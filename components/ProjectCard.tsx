import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileText, FolderGit2, Video } from "lucide-react";
import { Project } from "@/data/site";
import { StatusBadge } from "@/components/StatusBadge";
import { TechTag } from "@/components/TechTag";

type ProjectCardProps = {
  project: Project;
};

const projectLinks = [
  { key: "github", label: "GitHub", icon: FolderGit2 },
  { key: "liveDemo", label: "Live Demo", icon: ExternalLink },
  { key: "videoDemo", label: "Video Demo", icon: Video },
  { key: "report", label: "Report", icon: FileText },
] as const;

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="surface-card node-hover rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-xl font-semibold text-zinc-50">{project.title}</h2>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-3 text-sm font-medium text-zinc-200">{project.oneLine}</p>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <TechTag key={tag} label={tag} />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-[#4AA38A]/30 bg-[#4AA38A]/10 px-3 py-1.5 text-xs text-zinc-100 hover:border-[#4AA38A]/50"
        >
          Case Study
          <ArrowUpRight size={12} />
        </Link>
        {projectLinks.map(({ key, label, icon: Icon }) =>
          project.links[key] ? (
            <Link
              key={key}
              href={project.links[key]}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-[#4AA38A]/35"
            >
              <Icon size={12} />
              {label}
            </Link>
          ) : (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/10 px-3 py-1.5 text-xs text-zinc-500"
            >
              <Icon size={12} />
              {label} soon
            </span>
          ),
        )}
      </div>
    </article>
  );
}
