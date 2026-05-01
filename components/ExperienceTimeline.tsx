import { WorkExperienceItem } from "@/data/site";
import { TechTag } from "@/components/TechTag";

type ExperienceTimelineProps = {
  items: WorkExperienceItem[];
};

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <ol className="relative space-y-6 border-l border-white/10 pl-6">
      {items.map((item) => (
        <li key={`${item.organization}-${item.role}`} className="relative">
          <span className="absolute -left-[1.78rem] top-1.5 h-3 w-3 rounded-full border border-[#4AA38A]/50 bg-zinc-950 shadow-[0_0_18px_rgba(74,163,138,0.25)]" />
          <article className="surface-card node-hover rounded-2xl p-5">
            <p className="text-xs text-zinc-500">{item.period}</p>
            <h2 className="mt-1 text-lg font-semibold text-zinc-50">{item.role}</h2>
            <p className="text-sm text-zinc-400">{item.organization}</p>
            {item.summary ? (
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.summary}</p>
            ) : null}
            {item.tags && item.tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <TechTag key={tag} label={tag} />
                ))}
              </div>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
