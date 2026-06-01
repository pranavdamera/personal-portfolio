type TechTagProps = {
  label: string;
};

export function TechTag({ label }: TechTagProps) {
  return (
    <span className="text-sm text-zinc-500">
      {label}
    </span>
  );
}
