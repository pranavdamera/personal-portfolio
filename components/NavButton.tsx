import Link from "next/link";

type NavButtonProps = {
  label: string;
  href?: string;
};

export function NavButton({ label, href }: NavButtonProps) {
  if (!href) {
    return (
      <span className="mono-label inline-flex min-h-10 items-center rounded border border-dashed border-white/15 px-4 py-2 text-zinc-500">
        {label} soon
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="mono-label inline-flex min-h-10 items-center rounded border border-white/15 bg-[#313641] px-4 py-2 text-white transition hover:border-[#c8f6f9]/50 hover:bg-white hover:text-black"
    >
      {label}
    </Link>
  );
}
