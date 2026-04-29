import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getPostBySlug, siteData } from "@/data/site";

type WritingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteData.posts.map((post) => ({ slug: post.slug }));
}

export default async function WritingPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>
        <article className="space-y-8">
          <header className="space-y-3 border-b border-zinc-800 pb-8">
            <p className="text-xs text-zinc-500">
              {post.date} · {post.readTime}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 md:text-4xl">
              {post.title}
            </h1>
            <p className="text-base leading-8 text-zinc-300">{post.excerpt}</p>
          </header>
          <section className="space-y-6">
            <p className="text-sm leading-8 text-zinc-300 md:text-base">
              {post.body.intro}
            </p>
            <ul className="space-y-3">
              {post.body.keyPoints.map((point) => (
                <li
                  key={point}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 text-sm text-zinc-300 md:text-base"
                >
                  {point}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-8 text-zinc-300 md:text-base">
              {post.body.closing}
            </p>
          </section>
        </article>
      </Container>
    </main>
  );
}
