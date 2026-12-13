interface TechTagProps {
  label: string;
}

export function TechTag({ label }: TechTagProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E]/90 px-2.5 py-1 font-mono text-xs text-[#A4ACB8]">
      {label}
    </span>
  );
}
