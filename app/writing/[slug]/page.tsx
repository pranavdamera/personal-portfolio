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
      <Link href="/writing" className="mono-label mb-8 inline-flex items-center gap-2 text-zinc-500 hover:text-white">
        <ArrowLeft size={14} />
        Back to writing
      </Link>
      <p className="mono-label text-[#c8f6f9]">Writing</p>
      <h1 className="mt-3 text-4xl font-medium leading-tight text-white">{post.title}</h1>
      <p className="mono-label mt-3 text-zinc-500">
        {post.date} · {post.readTime}
      </p>
      <div className="light-card mt-6 p-6">
        <p className="leading-8 text-[#55565d]">{post.excerpt}</p>
      </div>
    </article>
  );
}
