interface TechTagProps {
  label: string;
}

export function TechTag({ label }: TechTagProps) {
  return (
    <span className="inline-flex items-center rounded-md border border-[rgba(242,244,248,0.14)] bg-[#0E1118]/90 px-2.5 py-1 font-mono text-xs text-[#A0A8B8]">
      {label}
    </span>
  );
}
