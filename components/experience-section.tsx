import { ExperienceItem } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type ExperienceSectionProps = {
  items: ExperienceItem[];
};

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section className="border-b border-zinc-800/80 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Builder timeline"
          description="A reusable timeline format for startup work, internships, technical roles, and leadership."
        />
        <ol className="relative space-y-8 border-l border-zinc-800 pl-6">
          {items.map((item) => (
            <li key={`${item.organization}-${item.role}`} className="relative">
              <span className="absolute -left-[2rem] top-1.5 h-3 w-3 rounded-full border border-zinc-600 bg-zinc-900" />
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5">
                <p className="text-xs text-zinc-500">{item.period}</p>
                <h3 className="mt-1 text-lg font-medium text-zinc-100">
                  {item.role}
                </h3>
                <p className="text-sm text-zinc-400">
                  {item.organization} · {item.location}
                </p>
                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  {item.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
