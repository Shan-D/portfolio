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
        <p className="mb-3 font-mono text-xs tracking-wider text-[#8E9BAE]">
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
                        ? "border-[#DCE4EE]/45 bg-[#1A1A1F] text-[#F2F4F8]"
                        : "border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] text-[#A4ACB8] hover:border-[rgba(220,228,238,0.18)] hover:text-[#F2F4F8]"
                    )}
                  >
                    <span className="font-mono text-[11px] text-[#DCE4EE]">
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
