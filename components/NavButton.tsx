import Link from "next/link";

type NavButtonProps = {
  label: string;
  href?: string;
};

export function NavButton({ label, href }: NavButtonProps) {
  if (!href) {
    return (
      <span className="inline-flex min-h-10 items-center rounded-full border border-dashed border-white/15 px-4 py-2 text-sm text-zinc-500">
        {label} soon
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex min-h-10 items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-[#4AA38A]/40 hover:text-zinc-50"
    >
      {label}
    </Link>
  );
}
