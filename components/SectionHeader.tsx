type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="mb-10">
      <p className="text-sm text-zinc-500">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-3xl font-medium leading-tight text-white md:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-2xl leading-8 text-zinc-400">{description}</p>
      ) : null}
    </header>
  );
}
