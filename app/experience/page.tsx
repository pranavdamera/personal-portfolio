import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ExperiencePage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Experience"
        title="Builder timeline"
        description="Roles and project arcs across software, inference systems, field evidence, and operator-facing tools."
      />
      <ExperienceTimeline items={siteData.workExperience} />
    </div>
  );
}
