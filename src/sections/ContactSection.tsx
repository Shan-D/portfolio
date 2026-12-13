import { ArrowUpRight, Code2, Globe, Mail, UserCheck } from "lucide-react";
import { socialProfileSlots } from "../data/social-links";
import type { SocialProfileSlot } from "../types/portfolio";
import { Container } from "../components/layout/Container";
import { SectionHeader } from "../components/shared/SectionHeader";

const slotIcons: Record<SocialProfileSlot["id"], typeof Mail> = {
  email: Mail,
  github: Code2,
  linkedin: UserCheck,
  creator: Globe,
};

export function ContactSection() {
  const activeSlots = socialProfileSlots.filter(
    (slot) => slot.available && slot.href
  );

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28">
      <Container>
        <SectionHeader
          index="04"
          eyebrow="CONTACT"
          title="Connect & Collaborate"
          description="Open to software engineering discussions, technical collaboration, and project inquiries."
        />

        {activeSlots.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {activeSlots.map((slot) => {
              const Icon = slotIcons[slot.id];
              return (
                <a
                  key={slot.id}
                  data-reveal-block
                  href={slot.href}
                  target={slot.id === "email" ? undefined : "_blank"}
                  rel={slot.id === "email" ? undefined : "noreferrer noopener"}
                  className="surface-glow card-hover-zoom group flex min-h-[104px] items-center justify-between gap-4 rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#131316] p-5 hover:bg-[#1A1A1F] sm:p-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE4EE]/30 bg-[#DCE4EE]/10 text-[#DCE4EE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-[#F2F4F8]">
                        {slot.label}
                      </p>
                      <p className="mt-1 break-all font-mono text-sm text-[#A4ACB8]">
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
        ) : (
          <div
            data-reveal-block
            className="surface-glow card-hover-zoom rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">
                  Direct Channels &amp; Developer Profiles
                </h3>
                <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
                  Direct email and verified developer profile links (GitHub, LinkedIn,
                  and technical content channels) are being finalized and will be
                  published in this section.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:col-span-5 lg:justify-end">
                {socialProfileSlots.map((slot) => {
                  const Icon = slotIcons[slot.id];
                  return (
                    <span
                      key={slot.id}
                      className="inline-flex items-center gap-2 rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] px-3.5 py-2.5 font-mono text-xs text-[#A4ACB8]"
                    >
                      <Icon className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                      <span>{slot.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
