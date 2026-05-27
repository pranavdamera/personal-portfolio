type TechTagProps = {
  label: string;
};

export function TechTag({ label }: TechTagProps) {
  return (
    <span className="mono-label rounded border border-white/10 bg-[#313641]/70 px-2.5 py-1 text-zinc-200">
      {label}
    </span>
  );
}
