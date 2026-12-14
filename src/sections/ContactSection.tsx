import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Mail, UserCheck } from "lucide-react";
import { profileData } from "../data/profile";
import { socialProfileSlots } from "../data/social-links";
import type { SocialProfileSlot } from "../types/portfolio";
import { Container } from "../components/layout/Container";
import { SectionHeader } from "../components/shared/SectionHeader";

const slotIcons: Record<SocialProfileSlot["id"], typeof Mail> = {
  email: Mail,
  github: Code2,
  linkedin: UserCheck,
};

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email.address);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profileData.contact.email.address;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28">
      <Container>
        <SectionHeader
          index="04"
          eyebrow="CONTACT"
          title="Connect & Collaborate"
          description="Open to software engineering discussions, technical collaboration, and project inquiries."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {socialProfileSlots.map((slot) => {
            const Icon = slotIcons[slot.id];
            const isEmail = slot.id === "email";

            if (isEmail) {
              return (
                <div
                  key={slot.id}
                  data-reveal-block
                  className="surface-glow card-hover-zoom flex min-h-[118px] flex-col justify-between gap-4 rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#131316] p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <a
                      href={slot.href}
                      data-cursor="link"
                      className="group flex min-w-0 flex-1 items-start gap-4"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE4EE]/30 bg-[#DCE4EE]/10 text-[#DCE4EE]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-base font-semibold text-[#F2F4F8] group-hover:text-[#DCE4EE]">
                          {slot.label}
                        </p>
                        <p className="mt-1 break-all font-mono text-xs text-[#A4ACB8]">
                          {slot.displayValue}
                        </p>
                      </div>
                    </a>
                    <a
                      href={slot.href}
                      aria-label={`Send email to ${slot.displayValue}`}
                      data-cursor="link"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] text-[#DCE4EE] transition-colors hover:border-[rgba(220,228,238,0.3)]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[rgba(220,228,238,0.09)] pt-3.5">
                    <span className="font-mono text-[11px] text-[#8E9BAE]">
                      Direct inbox · mailto fallback
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      data-cursor="link"
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#0C0C0E] px-3 py-1.5 font-mono text-xs font-medium text-[#DCE4EE] transition-colors hover:border-[rgba(220,228,238,0.32)] hover:bg-[#1A1A1F]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                          <span className="text-[#34D399]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={slot.id}
                data-reveal-block
                href={slot.href}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="link"
                className="surface-glow card-hover-zoom group flex min-h-[118px] items-center justify-between gap-4 rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#131316] p-5 hover:bg-[#1A1A1F] sm:p-6"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE4EE]/30 bg-[#DCE4EE]/10 text-[#DCE4EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-[#F2F4F8]">
                      {slot.label}
                    </p>
                    <p className="mt-1 break-all font-mono text-xs text-[#A4ACB8] sm:text-sm">
                      {slot.displayValue}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-[#DCE4EE] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
