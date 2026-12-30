import Link from "next/link";
import type { Post } from "@/types/post";

type PostsCardProps = {
  post: Post;
};

export default function PostsCard({ post }: PostsCardProps) {
  return (
    <li>
      <Link
        href={`/posts/${post.slug}`}
        className="group flex flex-col gap-1 py-4 border-b border-ghost/30"
      >
        <time dateTime={post.date} className="text-sm text-ghost">
          {post.date.replaceAll("-", ".")}
        </time>
        <h3 className="text-lg font-semibold group-hover:text-point transition">
          {post.title}
        </h3>
        <p className="text-light">{post.summary}</p>
      </Link>
    </li>
  );
}
