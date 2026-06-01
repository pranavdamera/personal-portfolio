import { DemoVideo } from "@/data/site";

type DemoCardProps = {
  video: DemoVideo;
};

export function DemoCard({ video }: DemoCardProps) {
  return (
    <article className="border-t border-white/10 py-7">
      {video.embedUrl ? (
        <iframe
          className="mb-4 aspect-video w-full rounded border border-white/10"
          src={video.embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : null}
      <h2 className="text-xl font-medium text-white">{video.title}</h2>
      <p className="mt-2 leading-7 text-zinc-500">{video.description}</p>
      {!video.embedUrl ? <p className="mt-3 text-sm text-zinc-600">Video coming soon.</p> : null}
    </article>
  );
}
