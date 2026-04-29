import { Project } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/ui/reveal";

type FeaturedProjectsSectionProps = {
  projects: Project[];
};

export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projects" className="border-b border-zinc-800/80 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Applied AI products across climate, healthcare, and verification systems"
          description="Projects are structured so links and progress can be updated in one place while preserving a consistent portfolio narrative."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
