import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const projectsDir = path.join(rootDir, "src", "data", "projects");

const projectFiles = [
  "aats.ts",
  "supply-management.ts",
  "tradex.ts",
  "vat-invoice-generator.ts",
  "restaurant-os.ts",
];

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function extractProjectMeta(fileName) {
  const source = fs.readFileSync(path.join(projectsDir, fileName), "utf8");
  const slugMatch = source.match(/slug:\s*"([^"]+)"/);
  const nameMatch = source.match(/name:\s*"([^"]+)"/);
  const descMatch = source.match(/shortDescription:\s*(?:\r?\n\s*)?"([^"]+)"/);

  if (!slugMatch || !nameMatch || !descMatch) {
    throw new Error(`Failed to extract metadata from ${fileName}`);
  }

  const slug = slugMatch[1];
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`Invalid project slug "${slug}" in ${fileName}`);
  }

  return {
    slug,
    name: nameMatch[1],
    shortDescription: descMatch[1],
  };
}

function replaceMetaTags(
  html,
  { title, description, robots = "index, follow", canonicalUrl }
) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeRobots = escapeHtml(robots);

  let updated = html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${safeTitle}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      (_, p1, p2) => `${p1}${safeDesc}${p2}`
    )
    .replace(
      /(<meta\s+name="robots"\s+content=")[^"]*(")/,
      (_, p1, p2) => `${p1}${safeRobots}${p2}`
    )
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
      (_, p1, p2) => `${p1}${safeTitle}${p2}`
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      (_, p1, p2) => `${p1}${safeDesc}${p2}`
    )
    .replace(
      /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
      (_, p1, p2) => `${p1}${safeTitle}${p2}`
    )
    .replace(
      /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
      (_, p1, p2) => `${p1}${safeDesc}${p2}`
    );

  if (canonicalUrl) {
    const safeCanonical = escapeHtml(canonicalUrl);
    if (/<link\s+rel="canonical"/.test(updated)) {
      updated = updated.replace(
        /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
        (_, p1, p2) => `${p1}${safeCanonical}${p2}`
      );
    } else {
      updated = updated.replace(
        "</head>",
        `    <link rel="canonical" href="${safeCanonical}" />\n  </head>`
      );
    }
  }

  return updated;
}

function resolveSiteOrigin() {
  const rawSiteUrl =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://shandev.tech");

  const parsed = new URL(rawSiteUrl);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error(`Unsupported SITE_URL protocol: ${parsed.protocol}`);
  }
  return parsed.origin;
}

const baseHtmlPath = path.join(distDir, "index.html");
if (!fs.existsSync(baseHtmlPath)) {
  throw new Error("dist/index.html not found. Run vite build first.");
}

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");
const projectsMeta = projectFiles.map(extractProjectMeta);

for (const project of projectsMeta) {
  const routeDir = path.join(distDir, "projects", project.slug);
  fs.mkdirSync(routeDir, { recursive: true });
  const routeHtml = replaceMetaTags(baseHtml, {
    title: `${project.name} Case Study — Shanaka Dilsara`,
    description: project.shortDescription,
  });
  fs.writeFileSync(path.join(routeDir, "index.html"), routeHtml, "utf8");
}

const siteOrigin = resolveSiteOrigin();

const aboutDir = path.join(distDir, "about");
fs.mkdirSync(aboutDir, { recursive: true });
const aboutHtml = replaceMetaTags(baseHtml, {
  title: "About — Shanaka Dilsara | Software Engineer",
  description:
    "Full-stack systems engineer and security-focused builder working across .NET 10, TypeScript/React, Python/FastAPI, and PostgreSQL.",
  canonicalUrl: `${siteOrigin}/about`,
});
fs.writeFileSync(path.join(aboutDir, "index.html"), aboutHtml, "utf8");

const notFoundHtml = replaceMetaTags(baseHtml, {
  title: "Page Not Found — Shanaka Dilsara",
  description:
    "The requested portfolio path does not exist. Return to the portfolio homepage or browse the selected projects.",
  robots: "noindex",
});
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

const urls = [
  `${siteOrigin}/`,
  `${siteOrigin}/about`,
  ...projectsMeta.map((project) => `${siteOrigin}/projects/${project.slug}`),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${escapeHtml(url)}</loc>\n  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${siteOrigin}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

console.log(
  `Generated static SEO files for ${projectsMeta.length} projects, 404.html, sitemap.xml, and robots.txt.`
);
