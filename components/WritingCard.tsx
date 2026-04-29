import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WritingPost } from "@/data/site";

type WritingCardProps = {
  post: WritingPost;
};

export function WritingCard({ post }: WritingCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-5 transition hover:-translate-y-0.5 hover:border-emerald-700/40">
      <p className="text-xs text-zinc-500">
        {post.date} · {post.readTime}
      </p>
      <h2 className="mt-2 text-lg font-semibold text-zinc-100">{post.title}</h2>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
      <Link
        href={`/writing/${post.slug}`}
        className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-emerald-200"
      >
        Read post
        <ArrowRight size={14} />
      </Link>
    </article>
  );
}
