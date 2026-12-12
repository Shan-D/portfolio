interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div data-reveal-header className="mb-12 md:mb-16">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-wider text-[#8D97AB]">
        <span className="text-[#7AA7FF]">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-[rgba(242,244,248,0.18)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="max-w-3xl font-display text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#F2F4F8]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#A0A8B8] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
