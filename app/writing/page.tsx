import { SectionHeader } from "@/components/SectionHeader";
import { WritingCard } from "@/components/WritingCard";
import { siteData } from "@/data/site";

export default function WritingIndexPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Writing"
        title="Build logs and technical posts"
        description="Short practical notes on architecture, deployment, infrastructure, and real-world ML product lessons."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {siteData.writing.map((post) => (
          <WritingCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
