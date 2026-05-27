import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ProjectsPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Featured work"
        title="Systems that turn raw signals into usable decisions"
        description="Selected builds across field evidence, sensor streams, verification workflows, and human-facing review tools."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {siteData.projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
