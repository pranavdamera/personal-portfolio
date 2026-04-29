import { ResearchCard } from "@/components/ResearchCard";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ResearchPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Research"
        title="Technical Reports, Research Notes, and Preprints in Progress"
        description="Publication-style documentation without inflated claims. Use this section to share practical reports and in-progress technical findings."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {siteData.research.map((item) => (
          <ResearchCard key={item.title} item={item} />
        ))}
      </div>
    </div>
  );
}
