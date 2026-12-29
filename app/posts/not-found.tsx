import Link from "next/link";

export default function PostNotFound () {
  return (
    <div className="flex flex-1 max-w-[1500px] w-full flex-col py-10 px-5 justify-center items-center">
      <h2 className="font-bold text-3xl">글을 찾을 수 없습니다</h2>
      <p className="text-sub mt-2 font-medium text-ml text-light">주소가 바뀌었거나 삭제된 글일 수 있어요</p>
      <Link href="/posts" className="text-ghost hover:text-point hover:underline underline-offset-4 transition-all mt-5">글 목록으로</Link>
    </div>
  )
}