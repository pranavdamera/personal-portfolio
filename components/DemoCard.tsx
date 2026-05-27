import { PlayCircle } from "lucide-react";
import { DemoVideo } from "@/data/site";

type DemoCardProps = {
  video: DemoVideo;
};

export function DemoCard({ video }: DemoCardProps) {
  return (
    <article className="surface-card node-hover overflow-hidden">
      {video.embedUrl ? (
        <iframe
          className="h-56 w-full"
          src={video.embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="terrain-grid flex h-56 flex-col items-center justify-center gap-3 bg-[#010120]/80 text-zinc-500">
          <PlayCircle size={28} className="text-[#c8f6f9]/80" />
          <p className="mono-label">Video coming soon</p>
        </div>
      )}
      <div className="p-5">
        <h2 className="text-lg font-medium text-white">{video.title}</h2>
        <p className="mt-2 text-sm leading-7 text-[#b9bac3]">{video.description}</p>
      </div>
    </article>
  );
}
