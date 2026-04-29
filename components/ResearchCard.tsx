import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ResearchItem } from "@/data/site";

type ResearchCardProps = {
  item: ResearchItem;
};

export function ResearchCard({ item }: ResearchCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-6">
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <span className="rounded-full border border-zinc-700 px-2.5 py-1 text-zinc-300">
          {item.type}
        </span>
        <span className="text-zinc-500">{item.date}</span>
      </div>
      <h2 className="mt-3 text-lg font-semibold text-zinc-100">{item.title}</h2>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{item.abstractPreview}</p>
      <p className="mt-3 text-sm text-zinc-300">
        Related project: <span className="text-zinc-200">{item.relatedProject}</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        {item.links.pdf ? (
          <Link href={item.links.pdf} className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-emerald-200">
            PDF
            <ArrowUpRight size={12} />
          </Link>
        ) : (
          <span className="text-zinc-500">PDF coming soon</span>
        )}
        {item.links.code ? (
          <Link href={item.links.code} className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-emerald-200">
            Code
            <ArrowUpRight size={12} />
          </Link>
        ) : (
          <span className="text-zinc-500">Code link coming soon</span>
        )}
      </div>
    </article>
  );
}
