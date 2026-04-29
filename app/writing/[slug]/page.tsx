import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { getWritingPostBySlug, siteData } from "@/data/site";

type WritingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteData.writing.map((post) => ({ slug: post.slug }));
}

export default async function WritingPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const post = getWritingPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/writing" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200">
        <ArrowLeft size={14} />
        Back to writing
      </Link>
      <SectionHeader eyebrow={`${post.date} · ${post.readTime}`} title={post.title} description={post.excerpt} />
      <section className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/35 p-6">
        <p className="text-sm leading-8 text-zinc-300 md:text-base">{post.body.intro}</p>
        <ul className="space-y-3">
          {post.body.keyPoints.map((point) => (
            <li key={point} className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 text-sm text-zinc-300 md:text-base">
              {point}
            </li>
          ))}
        </ul>
        <p className="text-sm leading-8 text-zinc-300 md:text-base">{post.body.closing}</p>
      </section>
    </article>
  );
}
