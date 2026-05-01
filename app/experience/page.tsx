import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ExperiencePage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Experience"
        title="Timeline"
        description="Roles and builder experiences across software and AI systems."
      />
      <ol className="relative mt-8 space-y-5 border-l border-white/10 pl-6">
        {siteData.workExperience.map((item) => (
          <li key={`${item.organization}-${item.role}`} className="relative">
            <span className="absolute -left-[1.78rem] top-1.5 h-3 w-3 rounded-full border border-[#4AA38A]/50 bg-black" />
            <article className="surface-card rounded-xl p-5">
              <p className="text-xs text-zinc-500">{item.period}</p>
              <h2 className="mt-1 text-lg font-medium text-zinc-100">{item.role}</h2>
              <p className="text-sm text-zinc-400">{item.organization}</p>
              {item.summary ? (
                <p className="mt-2 text-sm leading-7 text-zinc-400">{item.summary}</p>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
