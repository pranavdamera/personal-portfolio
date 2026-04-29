import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ExperiencePage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Experience"
        title="Builder timeline"
        description="Roles across startup building, applied ML systems engineering, and product development."
      />
      <ExperienceTimeline items={siteData.experience} />
    </div>
  );
}
