import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoCard } from "@/components/DemoCard";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { ResearchCard } from "@/components/ResearchCard";
import { SectionHeader } from "@/components/SectionHeader";
import { WritingCard } from "@/components/WritingCard";
import { siteData } from "@/data/site";

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-20">
      <Hero />

      <section>
        <SectionHeader
          eyebrow="Featured Areas"
          title="What I build across domains"
          description="A balanced portfolio of AI systems and full-stack product engineering across climate, healthcare, verification, and creative ML."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {siteData.featuredAreas.map((area) => (
            <article key={area.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-5">
              <h2 className="text-base font-semibold text-zinc-100">{area.title}</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-400">{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between gap-3">
          <SectionHeader eyebrow="Projects" title="Featured projects preview" />
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-emerald-200">
            View all
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {siteData.projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between gap-3">
          <SectionHeader eyebrow="Research" title="Technical reports preview" />
          <Link href="/research" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-emerald-200">
            View all
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {siteData.research.map((item) => (
            <ResearchCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between gap-3">
          <SectionHeader eyebrow="Demos" title="Demo preview" />
          <Link href="/demos" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-emerald-200">
            View all
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {siteData.demos.slice(0, 4).map((video) => (
            <DemoCard key={video.title} video={video} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between gap-3">
          <SectionHeader eyebrow="Experience" title="Timeline preview" />
          <Link href="/experience" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-emerald-200">
            View full timeline
            <ArrowRight size={14} />
          </Link>
        </div>
        <ExperienceTimeline items={siteData.experience.slice(0, 4)} />
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between gap-3">
          <SectionHeader eyebrow="Writing" title="Build logs preview" />
          <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-emerald-200">
            View all
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {siteData.writing.map((post) => (
            <WritingCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-emerald-800/40 bg-emerald-950/20 p-8 text-center md:p-12">
        <h2 className="text-2xl font-semibold text-zinc-100 md:text-3xl">
          Let&apos;s build systems that connect software, intelligence, and the real world.
        </h2>
        <Link
          href="/contact"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-700/50 bg-emerald-900/30 px-4 py-2 text-sm text-emerald-100 hover:border-emerald-500/70"
        >
          Contact
          <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  );
}
