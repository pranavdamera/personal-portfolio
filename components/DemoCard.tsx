import { PlayCircle } from "lucide-react";
import { DemoVideo } from "@/data/site";

type DemoCardProps = {
  video: DemoVideo;
};

export function DemoCard({ video }: DemoCardProps) {
  return (
    <article className="surface-card node-hover overflow-hidden rounded-2xl">
      {video.embedUrl ? (
        <iframe
          className="h-56 w-full"
          src={video.embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="flex h-56 flex-col items-center justify-center gap-3 bg-zinc-950/80 text-zinc-500">
          <PlayCircle size={28} className="text-[#4AA38A]/80" />
          <p className="text-sm">Video coming soon</p>
        </div>
      )}
      <div className="p-5">
        <h2 className="text-base font-semibold text-zinc-50">{video.title}</h2>
        <p className="mt-2 text-sm leading-7 text-zinc-400">{video.description}</p>
      </div>
    </article>
  );
}
