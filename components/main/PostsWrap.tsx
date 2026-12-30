import { posts } from "@/data/posts";
import PostsCard from "@/components/main/PostsCard";
import Link from "next/link";

// 메인 화면에 보여 줄 글 개수
const RECENT_COUNT = 6;

export default function PostsWrap() {
  // [...posts]로 복사한 뒤 정렬. sort()는 원본 배열을 바꾸기 때문에
  // 복사하지 않으면 다른 곳에서 쓰는 posts 순서까지 바뀜
  const recentPosts = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date)) // 최신 날짜가 앞으로
    .slice(0, RECENT_COUNT);

  return (
    <div className="posts-wrap mt-20 w-full">
      <div className="flex justify-between items-center gap-4 border-b border-ghost/30 mb-5">
        <h2 className="text-2xl font-medium text-ghost mb-3">Posts</h2>
        <Link href="/posts" className="text-sm text-ghost hover:underline underline-offset-4 hover:text-point transition cursor-pointer">view more</Link>
      </div>
      <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 sm:grid-rows-3 sm:grid-flow-col">
        {recentPosts.map((post) => (
          <PostsCard key={post.slug} post={post} />
        ))}
      </ul>
    </div>
  )
}
