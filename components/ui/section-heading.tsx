type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className="mb-10 space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 md:text-3xl">
        {title}
      </h2>
      <p className="max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
        {description}
      </p>
    </header>
  );
}
