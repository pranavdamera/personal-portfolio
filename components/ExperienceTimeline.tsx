import { WorkExperienceItem } from "@/data/site";
import { TechTag } from "@/components/TechTag";

type ExperienceTimelineProps = {
  items: WorkExperienceItem[];
};

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <ol className="space-y-8">
      {items.map((item) => (
        <li key={`${item.organization}-${item.role}`} className="border-t border-white/10 pt-6">
          <article>
            <p className="text-sm text-zinc-500">{item.period}</p>
            <h2 className="mt-2 text-xl font-medium text-white">{item.role}</h2>
            <p className="text-sm text-zinc-400">{item.organization}</p>
            {item.summary ? (
              <p className="mt-3 leading-7 text-zinc-500">{item.summary}</p>
            ) : null}
            {item.tags && item.tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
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
