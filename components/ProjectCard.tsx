import Link from "next/link";
import { Project } from "@/data/site";
import { StatusBadge } from "@/components/StatusBadge";
import { TechTag } from "@/components/TechTag";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border-t border-white/10 py-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-medium leading-tight text-white">
          <Link href={`/projects/${project.slug}`} className="hover:text-zinc-300">
            {project.title}
          </Link>
        </h2>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-3 leading-7 text-zinc-300">{project.oneLine}</p>
      <p className="mt-3 text-sm leading-7 text-zinc-500">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        {project.tags.map((tag) => (
          <TechTag key={tag} label={tag} />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
        <Link
          href={`/projects/${project.slug}`}
          className="quiet-link text-sm"
        >
          Case Study
        </Link>
        {project.links.github ? (
          <Link href={project.links.github} className="quiet-link text-sm">
            GitHub
          </Link>
        ) : null}
      </div>
    </article>
  );
}
