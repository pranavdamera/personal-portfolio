import { PlayCircle } from "lucide-react";
import { DemoVideo } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type DemoVideosSectionProps = {
  videos: DemoVideo[];
};

export function DemoVideosSection({ videos }: DemoVideosSectionProps) {
  return (
    <section className="border-b border-zinc-800/80 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Demo Videos"
          title="Product walkthroughs and prototype evidence"
          description="Embed YouTube, Loom, or hosted demo links when available. Placeholder cards still show cleanly when links are pending."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {videos.map((video) => (
            <article
              key={video.title}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30"
            >
              {video.embedUrl ? (
                <iframe
                  className="h-56 w-full"
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-56 flex-col items-center justify-center gap-3 bg-zinc-950 text-zinc-500">
                  <PlayCircle size={28} />
                  <p className="text-sm">Video link pending</p>
                </div>
              )}
              <div className="p-5">
                <h3 className="text-base font-medium text-zinc-100">{video.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
