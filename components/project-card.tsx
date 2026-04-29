import Link from "next/link";
import { ArrowUpRight, FileText, FolderGit2, Link2, Video } from "lucide-react";
import { Project } from "@/data/site";

type ProjectCardProps = {
  project: Project;
};

const linkMeta = [
  { key: "github", label: "GitHub", icon: FolderGit2 },
  { key: "liveDemo", label: "Live Demo", icon: Link2 },
  { key: "videoDemo", label: "Video", icon: Video },
  { key: "caseStudy", label: "Case Study", icon: FileText },
] as const;

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-zinc-100">{project.title}</h3>
          <p className="mt-2 text-sm leading-7 text-zinc-400">
            {project.shortDescription}
          </p>
        </div>
        <span className="rounded-full border border-emerald-600/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          {project.status}
        </span>
      </div>
      <p className="mb-5 text-sm leading-7 text-zinc-300">{project.summary}</p>
      <div className="mb-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {linkMeta.map(({ key, label, icon: Icon }) => {
          const href = project.links[key];
          if (!href) {
            return (
              <span
                key={key}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-700 px-2 py-2 text-xs text-zinc-500"
              >
                <Icon size={14} />
                {label}
              </span>
            );
          }

          return (
            <Link
              key={key}
              href={href}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-2 py-2 text-xs text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
            >
              <Icon size={14} />
              {label}
              <ArrowUpRight size={12} />
            </Link>
          );
        })}
      </div>
    </article>
  );
}
