import { Link, useLocation } from "react-router";
import { profileData } from "../../data/profile";
import { Container } from "./Container";

const footerLinks = [
  { id: "home", label: "Home", href: "#home", route: undefined },
  { id: "projects", label: "Projects", href: "#projects", route: undefined },
  { id: "about", label: "About", href: "#about", route: "/about" },
  { id: "skills", label: "Skills", href: "#skills", route: undefined },
  { id: "contact", label: "Contact", href: "#contact", route: undefined },
] as const;

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146Zm4.943 12.248V6.169H2.542v7.225h2.401Zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016Zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
      <rect
        x="1.5"
        y="3"
        width="13"
        height="10"
        rx="1.75"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2.25 4.25L8 8.75L13.75 4.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const socialLinks = [
    {
      id: "github",
      label: "GitHub profile — Shan-D",
      href: profileData.contact.github.href,
      external: true,
      Icon: GitHubIcon,
    },
    {
      id: "linkedin",
      label: "LinkedIn profile — Shanaka Dilsara",
      href: profileData.contact.linkedin.href,
      external: true,
      Icon: LinkedInIcon,
    },
    {
      id: "email",
      label: `Email ${profileData.contact.email.address}`,
      href: profileData.contact.email.href,
      external: false,
      Icon: EmailIcon,
    },
  ] as const;

  return (
    <footer className="border-t border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] py-10 sm:py-12">
      <Container>
        <div className="flex flex-col gap-6 border-b border-[rgba(220,228,238,0.09)] pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] font-display text-sm font-bold"
            >
              <span className="text-[#F2F4F8]">S</span>
              <span className="text-[#DCE4EE]">D</span>
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#F2F4F8]">
                {profileData.name}
              </p>
              <p className="font-mono text-xs text-[#8E9BAE]">
                {profileData.descriptor}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:flex-nowrap">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  {link.route ? (
                    <Link
                      to={link.route}
                      className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm text-[#A4ACB8] transition-colors hover:text-[#F2F4F8]"
                    >
                      {link.label}
                    </Link>
                  ) : isHome ? (
                    <a
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm text-[#A4ACB8] transition-colors hover:text-[#F2F4F8]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={`/${link.href}`}
                      className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm text-[#A4ACB8] transition-colors hover:text-[#F2F4F8]"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Three-Slot Anchored Bar */}
        <div className="mt-7 grid grid-cols-1 items-center gap-5 md:grid-cols-3">
          {/* Left: GitHub, LinkedIn, Email */}
          <div className="flex items-center gap-2 justify-self-start">
            {socialLinks.map(({ id, label, href, external, Icon }) => (
              <a
                key={id}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer noopener" : undefined}
                aria-label={label}
                data-cursor="link"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.12)] bg-[#131316] text-[#8E9BAE] transition-colors duration-200 hover:border-[rgba(220,228,238,0.28)] hover:text-[#DCE4EE]"
              >
                <Icon />
              </a>
            ))}
          </div>

          {/* Center: Engineering Motto */}
          <p className="font-mono text-xs text-[#8E9BAE] md:text-center">
            Engineered for clarity, security, and scale.
          </p>

          {/* Right: Location / Availability Badge */}
          <div className="justify-self-start md:justify-self-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] px-3.5 py-1.5 font-mono text-xs text-[#DCE4EE]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#34D399]"
              />
              <span>Based in Sri Lanka · UTC+5:30</span>
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[rgba(220,228,238,0.09)] pt-5 text-xs text-[#8E9BAE] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, TypeScript, Tailwind CSS &amp; GSAP.</p>
        </div>
      </Container>
    </footer>
  );
}
