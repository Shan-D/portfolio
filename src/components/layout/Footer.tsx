import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router";
import { profileData } from "../../data/profile";
import { socialProfileSlots } from "../../data/social-links";
import { Container } from "./Container";

const footerLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const activeProfiles = socialProfileSlots.filter(
    (slot) => slot.available && slot.href
  );

  return (
    <footer className="border-t border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] py-12">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="flex items-center gap-3.5 md:col-span-5">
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

          <div className="flex flex-col gap-4 md:col-span-7 md:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:flex-nowrap">
                {footerLinks.map((link) => (
                  <li key={link.id}>
                    {isHome ? (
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

            {activeProfiles.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3">
                {activeProfiles.map((slot) => (
                  <a
                    key={slot.id}
                    href={slot.href}
                    target={slot.id === "email" ? undefined : "_blank"}
                    rel={slot.id === "email" ? undefined : "noreferrer noopener"}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3 py-2 font-mono text-xs text-[#A4ACB8] transition-colors hover:border-[#DCE4EE]/40 hover:text-[#F2F4F8]"
                  >
                    <span>{slot.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[rgba(220,228,238,0.09)] pt-6 text-xs text-[#8E9BAE] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, TypeScript, Tailwind CSS &amp; GSAP.</p>
        </div>
      </Container>
    </footer>
  );
}
