import Link from "next/link";
import { YouTubeEmbed } from "./YouTubeEmbed";
import { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

interface Props {
  project: Project;
}

function getGitHubOGImage(url: string): string | null {
  const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (match) {
    return `https://opengraph.githubassets.com/main/${match[1]}/${match[2]}`;
  }
  return null;
}

export function ProjectCard({ project }: Props) {
  const hasYoutube = !!project.youtubeId;
  const hasPreview = !!project.previewImage;
  const ogImage =
    !hasYoutube && !hasPreview && project.githubUrl
      ? getGitHubOGImage(project.githubUrl)
      : null;

  return (
    <article className={styles.card}>
      {hasYoutube && <YouTubeEmbed videoId={project.youtubeId!} />}

      {!hasYoutube && hasPreview && (
        <div className={styles.mediaWrapper}>
          {project.githubUrl ? (
            <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <img
                src={project.previewImage}
                alt={project.title}
                className={styles.previewImg}
              />
            </Link>
          ) : (
            <img
              src={project.previewImage}
              alt={project.title}
              className={styles.previewImg}
            />
          )}
        </div>
      )}

      {!hasYoutube && !hasPreview && ogImage && (
        <div className={styles.mediaWrapper}>
          <Link href={project.githubUrl!} target="_blank" rel="noopener noreferrer">
            <img
              src={ogImage}
              alt={`${project.title} on GitHub`}
              className={styles.previewImg}
            />
          </Link>
        </div>
      )}

      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className={styles.links}>
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              GitHub →
            </Link>
          )}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              Live Demo →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
