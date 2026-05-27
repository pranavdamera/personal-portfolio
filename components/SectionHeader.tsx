type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="mb-8 border-b border-white/10 pb-6 md:mb-10">
      <p className="mono-label text-[#c8f6f9]">
        {eyebrow}
      </p>
      <h1 className="mt-3 max-w-4xl text-3xl font-medium leading-tight text-white md:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#b9bac3]">{description}</p>
      ) : null}
    </header>
  );
}
