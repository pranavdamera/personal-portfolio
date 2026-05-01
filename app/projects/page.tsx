import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ProjectsPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Featured Work"
        title="Applied AI and full-stack product work"
        description="A cross-domain portfolio spanning climate and energy intelligence, healthcare systems, physical-world verification, and creative ML."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {siteData.projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
