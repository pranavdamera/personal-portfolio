import { DemoCard } from "@/components/DemoCard";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function DemosPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Demo Gallery"
        title="Video demo gallery"
        description="A polished set of walkthrough cards for system behavior, prototype evidence, and product UX."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {siteData.demos.map((video) => (
          <DemoCard key={video.title} video={video} />
        ))}
      </div>
    </div>
  );
}
