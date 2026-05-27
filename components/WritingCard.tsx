import Link from "next/link";
import { WritingPost } from "@/data/site";

type WritingCardProps = {
  post: WritingPost;
};

export function WritingCard({ post }: WritingCardProps) {
  return (
    <article className="light-card node-hover p-5">
      <p className="mono-label text-[#959494]">
        {post.date} · {post.readTime}
      </p>
      <h2 className="mt-3 text-xl font-medium leading-snug text-black">{post.title}</h2>
      <p className="mt-3 text-sm leading-7 text-[#55565d]">{post.excerpt}</p>
      <Link href={`/writing/${post.slug}`} className="mono-label mt-5 inline-block rounded bg-black px-3 py-2 text-white hover:bg-[#313641]">
        Read note
      </Link>
    </article>
  );
}
