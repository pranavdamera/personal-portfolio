import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
    <article className="mx-auto max-w-3xl">
      <Link href="/writing" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-100">
        <ArrowLeft size={14} />
        Back to writing
      </Link>
      <p className="text-xs uppercase tracking-[0.18em] text-[#4AA38A]">Writing</p>
      <h1 className="mt-3 text-3xl font-semibold text-zinc-100">{post.title}</h1>
      <p className="mt-2 text-sm text-zinc-500">
        {post.date} · {post.readTime}
      </p>
      <div className="surface-card mt-6 rounded-xl p-6">
        <p className="text-zinc-300">{post.excerpt}</p>
      </div>
    </article>
  );
}
