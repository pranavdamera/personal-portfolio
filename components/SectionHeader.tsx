type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="mb-8 space-y-3 md:mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
        {eyebrow}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-100 md:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">{description}</p>
      ) : null}
    </header>
  );
}
