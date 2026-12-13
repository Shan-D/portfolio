import { Link, useLocation } from "react-router";
import { profileData } from "../../data/profile";
import { socialProfileSlots } from "../../data/social-links";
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

function DiscordIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const githubSlot = socialProfileSlots.find((s) => s.id === "github");
  const linkedinSlot = socialProfileSlots.find((s) => s.id === "linkedin");
  const creatorSlot = socialProfileSlots.find((s) => s.id === "creator");

  const socialIcons = [
    {
      id: "github",
      label: "GitHub",
      href: githubSlot?.available && githubSlot.href ? githubSlot.href : undefined,
      Icon: GitHubIcon,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href:
        linkedinSlot?.available && linkedinSlot.href
          ? linkedinSlot.href
          : undefined,
      Icon: LinkedInIcon,
    },
    {
      id: "discord",
      label: "Discord",
      href: undefined,
      Icon: DiscordIcon,
    },
    {
      id: "youtube",
      label: "YouTube",
      href:
        creatorSlot?.available && creatorSlot.href
          ? creatorSlot.href
          : undefined,
      Icon: YouTubeIcon,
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
          {/* Left: Social Icons */}
          <div className="flex items-center gap-2 justify-self-start">
            {socialIcons.map(({ id, label, href, Icon }) =>
              href ? (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  data-cursor="link"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.12)] bg-[#131316] text-[#8E9BAE] transition-colors duration-200 hover:border-[rgba(220,228,238,0.28)] hover:text-[#DCE4EE]"
                >
                  <Icon />
                </a>
              ) : isHome ? (
                <a
                  key={id}
                  href="#contact"
                  aria-label={`${label} — contact section`}
                  data-cursor="link"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.12)] bg-[#131316] text-[#8E9BAE] transition-colors duration-200 hover:border-[rgba(220,228,238,0.28)] hover:text-[#DCE4EE]"
                >
                  <Icon />
                </a>
              ) : (
                <Link
                  key={id}
                  to="/#contact"
                  aria-label={`${label} — contact section`}
                  data-cursor="link"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.12)] bg-[#131316] text-[#8E9BAE] transition-colors duration-200 hover:border-[rgba(220,228,238,0.28)] hover:text-[#DCE4EE]"
                >
                  <Icon />
                </Link>
              )
            )}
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
