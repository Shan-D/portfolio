function setMetaTag(selector: string, attribute: "name" | "property", key: string, content: string): void {
  let meta = document.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export interface DocumentMetaOptions {
  robots?: string;
}

export function applyDocumentMeta(
  title: string,
  description?: string,
  options?: DocumentMetaOptions
): void {
  if (typeof document === "undefined") return;
  document.title = title;
  setMetaTag('meta[property="og:title"]', "property", "og:title", title);
  setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);

  if (description) {
    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
  }

  setMetaTag(
    'meta[name="robots"]',
    "name",
    "robots",
    options?.robots ?? "index, follow"
  );
}
