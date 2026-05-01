type TechTagProps = {
  label: string;
};

export function TechTag({ label }: TechTagProps) {
  return (
    <span className="rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1 text-xs text-zinc-300">
      {label}
    </span>
  );
}
