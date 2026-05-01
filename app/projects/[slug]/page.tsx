import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { TechTag } from "@/components/TechTag";
import { getProjectBySlug, siteData } from "@/data/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteData.projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const sections = [
    { label: "Problem", value: project.caseStudy.problem },
    { label: "Why it matters", value: project.caseStudy.whyItMatters },
    { label: "What I built", value: project.caseStudy.whatIBuilt },
    { label: "System architecture", value: project.caseStudy.systemArchitecture },
    { label: "Results / current progress", value: project.caseStudy.progress },
    { label: "Next steps", value: project.caseStudy.nextSteps },
  ];

  const links = [
    { label: "GitHub", href: project.links.github },
    { label: "Live Demo", href: project.links.liveDemo },
    { label: "Video Demo", href: project.links.videoDemo },
    { label: "Report", href: project.links.report },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-100">
        <ArrowLeft size={14} />
        Back to projects
      </Link>
      <div className="mb-6">
        <SectionHeader eyebrow="Project Case Study" title={project.title} description={project.oneLine} />
        <StatusBadge status={project.status} />
      </div>
      <p className="surface-card rounded-2xl p-5 text-sm leading-7 text-zinc-300">
        {project.description}
      </p>
      <section className="surface-card mt-8 space-y-7 rounded-2xl p-5 md:p-6">
        {sections.map((section) => (
          <article key={section.label}>
            <h2 className="text-lg font-semibold text-zinc-50">{section.label}</h2>
            <p className="mt-2 text-sm leading-8 text-zinc-400 md:text-base">{section.value}</p>
          </article>
        ))}
      </section>
      <section className="surface-card mt-8 rounded-2xl p-5 md:p-6">
        <h2 className="text-lg font-semibold text-zinc-50">Tech stack</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.caseStudy.techStack.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>
      </section>
      <section className="mt-8 rounded-2xl border border-dashed border-white/12 bg-zinc-950/60 p-6">
        <h2 className="text-lg font-semibold text-zinc-50">Screenshots / video placeholder</h2>
        <p className="mt-2 text-sm leading-7 text-zinc-400">{project.caseStudy.mediaPlaceholder}</p>
      </section>
      <section className="surface-card mt-8 rounded-2xl p-5 md:p-6">
        <h2 className="text-lg font-semibold text-zinc-50">Links</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {links.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-sm text-zinc-100 hover:border-[#4AA38A]/40"
              >
                {link.label}
                <ArrowUpRight size={12} />
              </Link>
            ) : (
              <span key={link.label} className="rounded-full border border-dashed border-white/12 px-4 py-2 text-sm text-zinc-500">
                {link.label} coming soon
              </span>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
