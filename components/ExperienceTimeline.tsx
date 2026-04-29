import { ExperienceItem } from "@/data/site";
import { TechTag } from "@/components/TechTag";

type ExperienceTimelineProps = {
  items: ExperienceItem[];
};

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <ol className="relative space-y-6 border-l border-zinc-800 pl-6">
      {items.map((item) => (
        <li key={`${item.organization}-${item.role}`} className="relative">
          <span className="absolute -left-[1.78rem] top-1.5 h-3 w-3 rounded-full border border-emerald-700/50 bg-zinc-950" />
          <article className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-5">
            <p className="text-xs text-zinc-500">{item.period}</p>
            <h2 className="mt-1 text-lg font-semibold text-zinc-100">{item.role}</h2>
            <p className="text-sm text-zinc-300">{item.organization}</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{item.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <TechTag key={tag} label={tag} />
              ))}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
