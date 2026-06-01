import Link from "next/link";
import { notFound } from "next/navigation";
import { getWritingBySlug, siteData } from "@/data/site";

type WritingDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteData.writing.map((post) => ({ slug: post.slug }));
}

export default async function WritingDetailPage({ params }: WritingDetailPageProps) {
  const { slug } = await params;
  const post = getWritingBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Link href="/writing" className="quiet-link mb-8 inline-block text-sm">
        Back to writing
      </Link>
      <p className="text-sm text-zinc-500">Writing</p>
      <h1 className="mt-3 text-4xl font-medium leading-tight text-white">{post.title}</h1>
      <p className="mt-3 text-sm text-zinc-500">
        {post.date} / {post.readTime}
      </p>
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="leading-8 text-zinc-400">{post.excerpt}</p>
      </div>
    </article>
  );
}
