import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { GitHubCalendar } from "@/components/GitHubCalendar";
import { PageTransition } from "@/components/PageTransition";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

export default function ProjectsPage() {
  return (
    <PageTransition>
      <SectionHeading eyebrow="Selected work" title="Projects" />
      <GitHubCalendar username="pranavdamera" />
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </PageTransition>
  );
}
