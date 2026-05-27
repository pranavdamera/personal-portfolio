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
      <Link href="/projects" className="mono-label mb-8 inline-flex items-center gap-2 text-zinc-500 hover:text-white">
        <ArrowLeft size={14} />
        Back to projects
      </Link>
      <div className="mb-6">
        <SectionHeader eyebrow="Project Case Study" title={project.title} description={project.oneLine} />
        <StatusBadge status={project.status} />
      </div>
      <p className="surface-card p-5 text-sm leading-7 text-[#b9bac3]">
        {project.description}
      </p>
      <section className="surface-card mt-8 space-y-7 p-5 md:p-6">
        {sections.map((section) => (
          <article key={section.label} className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
            <h2 className="mono-label text-[#c8f6f9]">{section.label}</h2>
            <p className="mt-3 text-sm leading-8 text-[#b9bac3] md:text-base">{section.value}</p>
          </article>
        ))}
      </section>
      <section className="surface-card mt-8 p-5 md:p-6">
        <h2 className="mono-label text-[#c8f6f9]">Tech stack</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.caseStudy.techStack.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>
      </section>
      <section className="terrain-grid mt-8 rounded border border-dashed border-white/12 bg-[#010120]/70 p-6">
        <h2 className="mono-label text-[#c8f6f9]">Screenshots / video placeholder</h2>
        <p className="mt-3 text-sm leading-7 text-[#b9bac3]">{project.caseStudy.mediaPlaceholder}</p>
      </section>
      <section className="surface-card mt-8 p-5 md:p-6">
        <h2 className="mono-label text-[#c8f6f9]">Links</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {links.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href}
                className="mono-label inline-flex items-center gap-1.5 rounded border border-white/12 px-4 py-2 text-white hover:border-[#c8f6f9]/45"
              >
                {link.label}
                <ArrowUpRight size={12} />
              </Link>
            ) : (
              <span key={link.label} className="mono-label rounded border border-dashed border-white/12 px-4 py-2 text-zinc-500">
                {link.label} coming soon
              </span>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
