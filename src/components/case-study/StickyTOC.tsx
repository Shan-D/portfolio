import { cn } from "../../lib/cn";

export interface TocSectionItem {
  id: string;
  number: string;
  label: string;
}

interface StickyTOCProps {
  items: TocSectionItem[];
  activeSectionId: string;
}

export function StickyTOC({ items, activeSectionId }: StickyTOCProps) {
  return (
    <aside aria-label="Case study sections">
      <div className="lg:sticky lg:top-24">
        <p className="mb-3 font-mono text-xs tracking-wider text-[#8D97AB]">
          CASE STUDY INDEX
        </p>

        <nav aria-label="Case study table of contents">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {items.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors lg:w-full lg:text-sm",
                      isActive
                        ? "border-[#4F8BFF]/45 bg-[#1C2230] text-[#F2F4F8]"
                        : "border-[rgba(242,244,248,0.08)] bg-[#0E1118] text-[#A0A8B8] hover:border-[rgba(242,244,248,0.18)] hover:text-[#F2F4F8]"
                    )}
                  >
                    <span className="font-mono text-[11px] text-[#7AA7FF]">
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
