type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="mb-8 space-y-3 md:mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4AA38A]">
        {eyebrow}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="max-w-3xl text-base leading-8 text-zinc-400">{description}</p>
      ) : null}
    </header>
  );
}
