import type { ProjectStatusBadge } from "../../types/portfolio";
import { cn } from "../../lib/cn";

const badgeStyles: Record<
  ProjectStatusBadge["key"],
  { container: string; dot: string }
> = {
  "production-ready": {
    container:
      "text-[#34D399] bg-[#34D399]/12 border-[#34D399]/30",
    dot: "bg-[#34D399]",
  },
  completed: {
    container:
      "text-[#DCE4EE] bg-[#DCE4EE]/12 border-[#DCE4EE]/30",
    dot: "bg-[#DCE4EE]",
  },
  "backend-completed": {
    container:
      "text-[#C8D3E0] bg-[#8E9BAE]/15 border-[#C8D3E0]/35",
    dot: "bg-[#C8D3E0]",
  },
  "frontend-in-progress": {
    container:
      "text-[#FBBF24] bg-[#FBBF24]/12 border-[#FBBF24]/30",
    dot: "bg-[#FBBF24]",
  },
};

interface StatusBadgeProps {
  badge: ProjectStatusBadge;
}

export function StatusBadge({ badge }: StatusBadgeProps) {
  const style = badgeStyles[badge.key];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-xs font-medium tracking-tight",
        style.container
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-1.5 w-1.5 shrink-0 rounded-full", style.dot)}
      />
      <span>{badge.label}</span>
    </span>
  );
}
