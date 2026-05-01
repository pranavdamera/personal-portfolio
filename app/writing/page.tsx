import { SectionHeader } from "@/components/SectionHeader";
import { WritingCard } from "@/components/WritingCard";
import { siteData } from "@/data/site";

export default function WritingPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Writing"
        title="Build logs and technical notes"
        description="Short notes from projects, deployment, and systems design decisions."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {siteData.writing.map((post) => (
          <WritingCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
