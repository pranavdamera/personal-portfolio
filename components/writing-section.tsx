import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Post } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type WritingSectionProps = {
  posts: Post[];
};

export function WritingSection({ posts }: WritingSectionProps) {
  return (
    <section className="border-b border-zinc-800/80 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Writing / Build Logs"
          title="Short technical notes from real product work"
          description="Blog-style entries that document architecture decisions, deployment lessons, and system design trade-offs."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5"
            >
              <p className="text-xs text-zinc-500">
                {post.date} · {post.readTime}
              </p>
              <h3 className="mt-2 text-lg font-medium text-zinc-100">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
              <Link
                href={`/writing/${post.slug}`}
                className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-zinc-100"
              >
                Read note
                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
