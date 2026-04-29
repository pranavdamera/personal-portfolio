import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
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
    { label: "Architecture", value: project.caseStudy.architecture },
    { label: "Results / current status", value: project.caseStudy.resultsAndStatus },
    { label: "Next steps", value: project.caseStudy.nextSteps },
  ];

  return (
    <main className="py-16 md:py-24">
      <Container className="max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>
        <header className="space-y-4 border-b border-zinc-800 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Project Case Study
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 md:text-5xl">
            {project.title}
          </h1>
          <p className="text-base leading-8 text-zinc-300 md:text-lg">
            {project.caseStudy.oneLineSummary}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.caseStudy.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        <section className="mt-10 space-y-8">
          {sections.map((section) => (
            <article key={section.label} className="space-y-3">
              <h2 className="text-xl font-medium text-zinc-100">{section.label}</h2>
              <p className="text-sm leading-8 text-zinc-300 md:text-base">
                {section.value}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/40 p-6">
          <h2 className="text-xl font-medium text-zinc-100">
            Screenshots / video placeholder
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">
            {project.caseStudy.mediaPlaceholder}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-medium text-zinc-100">Links</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {Object.entries(project.links).map(([key, href]) =>
              href ? (
                <Link
                  key={key}
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
                >
                  {key}
                  <ArrowUpRight size={12} />
                </Link>
              ) : (
                <span
                  key={key}
                  className="rounded-full border border-dashed border-zinc-700 px-4 py-2 text-sm text-zinc-500"
                >
                  {key} pending
                </span>
              ),
            )}
          </div>
        </section>
      </Container>
    </main>
  );
}
