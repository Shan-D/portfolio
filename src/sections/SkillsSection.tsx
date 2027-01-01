import { useRef, useState, type KeyboardEvent } from "react";
import {
  Code2,
  Database,
  Gamepad2,
  Layout,
  Monitor,
  Server,
  ShieldCheck,
} from "lucide-react";
import { skillCategories } from "../data/skills";
import { projects } from "../data/projects";
import type { SkillCategory } from "../types/portfolio";
import { cn } from "../lib/cn";
import { Container } from "../components/layout/Container";
import { SectionHeader } from "../components/shared/SectionHeader";

const categoryIcons: Record<SkillCategory["iconKey"], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  monitor: Monitor,
  gamepad: Gamepad2,
  database: Database,
  shield: ShieldCheck,
};

const projectLookup = new Map(
  projects.map((p) => [p.slug, { number: p.projectNumber, name: p.name }])
);

export function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeCategory = skillCategories[activeIndex] ?? skillCategories[0];

  const selectAndFocusTab = (nextIndex: number) => {
    const normalized =
      (nextIndex + skillCategories.length) % skillCategories.length;
    setActiveIndex(normalized);
    tabRefs.current[normalized]?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectAndFocusTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectAndFocusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectAndFocusTab(0);
        break;
      case "End":
        event.preventDefault();
        selectAndFocusTab(skillCategories.length - 1);
        break;
    }
  };

  if (!activeCategory) return null;

  const ActiveIcon = categoryIcons[activeCategory.iconKey];

  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] py-24"
    >
      <Container>
        <SectionHeader
          index="03"
          eyebrow="TECHNICAL SKILLS"
          title="Capabilities Across Stack & Architecture"
          description="Organized across seven core domains—only technologies actively applied in software systems, applications, and interactive environments."
        />

        <div data-reveal-block className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-label="Technical skill categories"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-4 lg:flex lg:h-full lg:flex-col lg:justify-between"
          >
            {skillCategories.map((category, index) => {
              const Icon = categoryIcons[category.iconKey];
              const isSelected = index === activeIndex;

              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`skill-tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`skill-panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={cn(
                    "flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-200",
                    isSelected
                      ? "border-[#DCE4EE]/55 bg-[#1A1A1F] text-[#F2F4F8]"
                      : "border-[rgba(220,228,238,0.09)] bg-[#131316]/80 text-[#A4ACB8] hover:border-[rgba(220,228,238,0.22)] hover:text-[#F2F4F8]"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isSelected ? "text-[#DCE4EE]" : "text-[#8E9BAE]"
                      )}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium leading-snug">
                      {category.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-[#8E9BAE]">
                    {category.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`skill-panel-${activeCategory.id}`}
            aria-labelledby={`skill-tab-${activeCategory.id}`}
            tabIndex={0}
            className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#131316] p-5 sm:p-8 lg:col-span-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgba(220,228,238,0.09)] pb-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE4EE]/30 bg-[#DCE4EE]/10 text-[#DCE4EE]">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F2F4F8] sm:text-2xl">
                    {activeCategory.label}
                  </h3>
                  <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-[#A4ACB8]">
                    {activeCategory.summary}
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeCategory.items.map((item) => (
                <li
                  key={item.name}
                  className="card-hover-zoom flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0C0C0E] p-4"
                >
                  <span className="font-mono text-sm font-medium text-[#F2F4F8]">
                    {item.name}
                  </span>

                  {item.relatedProjectSlugs.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-[#8E9BAE]">
                        Applied in:
                      </span>
                      {item.relatedProjectSlugs.map((slug) => {
                        const match = projectLookup.get(slug);
                        if (!match) return null;
                        return (
                          <a
                            key={slug}
                            href={`#project-${slug}`}
                            aria-label={`${item.name} applied in project ${match.number}: ${match.name}`}
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3 py-2 font-mono text-xs text-[#DCE4EE] transition-colors hover:border-[#DCE4EE]/50 hover:bg-[#1A1A1F] md:min-h-[30px] md:min-w-0 md:px-2.5 md:py-0.5 md:text-[11px]"
                          >
                            {match.number}
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="font-mono text-[11px] text-[#8E9BAE]">
                      Core technical capability
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
