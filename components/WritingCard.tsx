import Link from "next/link";
import { WritingPost } from "@/data/site";

type WritingCardProps = {
  post: WritingPost;
};

export function WritingCard({ post }: WritingCardProps) {
  return (
    <article className="border-t border-white/10 py-7">
      <p className="text-sm text-zinc-500">
        {post.date} / {post.readTime}
      </p>
      <h2 className="mt-3 text-xl font-medium leading-snug text-white">
        <Link href={`/writing/${post.slug}`} className="hover:text-zinc-300">
          {post.title}
        </Link>
      </h2>
      <p className="mt-3 leading-7 text-zinc-500">{post.excerpt}</p>
      <Link href={`/writing/${post.slug}`} className="quiet-link mt-4 inline-block text-sm">
        Read note
      </Link>
    </article>
  );
}
