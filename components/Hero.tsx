import Link from "next/link";
import { Mail } from "lucide-react";
import { siteData } from "@/data/site";

export function Hero() {
  return (
    <section className="rounded-3xl border border-zinc-800 bg-zinc-900/45 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.18)] md:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
        Grounded Intelligence Systems
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-100 md:text-6xl">
        {siteData.person.name}
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-200 md:text-2xl">
        {siteData.person.title}
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
        {siteData.person.subtitle}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {siteData.person.links.map((link) =>
          link.href ? (
            <Link
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 hover:border-emerald-700/60 hover:text-zinc-100"
            >
              {link.label === "Email" ? <Mail size={14} /> : null}
              {link.label}
            </Link>
          ) : (
            <span
              key={link.label}
              className="inline-flex items-center rounded-full border border-dashed border-zinc-700 px-4 py-2 text-sm text-zinc-500"
            >
              {link.label} coming soon
            </span>
          ),
        )}
      </div>
      <p className="mt-7 rounded-xl border border-emerald-800/30 bg-emerald-900/15 px-4 py-3 text-sm text-emerald-100">
        <span className="font-medium">Currently building:</span>{" "}
        {siteData.person.currentlyBuilding}
      </p>
    </section>
  );
}
