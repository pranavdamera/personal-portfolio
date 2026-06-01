import Link from "next/link";
import { notFound } from "next/navigation";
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
    <div>
      <Link href="/projects" className="quiet-link mb-8 inline-block text-sm">
        Back to projects
      </Link>
      <div className="mb-6">
        <SectionHeader eyebrow="Project Case Study" title={project.title} description={project.oneLine} />
        <StatusBadge status={project.status} />
      </div>
      <p className="border-t border-white/10 pt-6 leading-8 text-zinc-400">
        {project.description}
      </p>
      <section className="mt-10 space-y-8">
        {sections.map((section) => (
          <article key={section.label} className="border-t border-white/10 pt-6">
            <h2 className="text-sm text-zinc-500">{section.label}</h2>
            <p className="mt-3 leading-8 text-zinc-300">{section.value}</p>
          </article>
        ))}
      </section>
      <section className="mt-10 border-t border-white/10 pt-6">
        <h2 className="text-sm text-zinc-500">Tech stack</h2>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          {project.caseStudy.techStack.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>
      </section>
      <section className="mt-10 border-t border-white/10 pt-6">
        <h2 className="text-sm text-zinc-500">Screenshots / video</h2>
        <p className="mt-3 leading-7 text-zinc-500">{project.caseStudy.mediaPlaceholder}</p>
      </section>
      <section className="mt-10 border-t border-white/10 pt-6">
        <h2 className="text-sm text-zinc-500">Links</h2>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href}
                className="quiet-link text-sm"
              >
                {link.label}
              </Link>
            ) : (
              <span key={link.label} className="text-sm text-zinc-600">
                {link.label} coming soon
              </span>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
