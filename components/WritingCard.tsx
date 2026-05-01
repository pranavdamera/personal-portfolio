import Link from "next/link";
import { WritingPost } from "@/data/site";

type WritingCardProps = {
  post: WritingPost;
};

export function WritingCard({ post }: WritingCardProps) {
  return (
    <article className="surface-card rounded-xl p-5">
      <p className="text-xs text-zinc-500">
        {post.date} · {post.readTime}
      </p>
      <h2 className="mt-2 text-lg font-medium text-zinc-100">{post.title}</h2>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{post.excerpt}</p>
      <Link href={`/writing/${post.slug}`} className="mt-4 inline-block text-sm text-[#4AA38A] hover:underline">
        Read note
      </Link>
    </article>
  );
}
