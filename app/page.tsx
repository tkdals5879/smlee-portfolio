import IntroWrap from "@/components/main/IntroWrap";
import PostsWrap from "@/components/main/PostsWrap";
import WorksWrap from "@/components/main/WorksWrap";

export default function Home() {
  return (
    <div className="max-w-[1500px] w-full flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-1 flex w-full flex-col gap-30 items-center py-10 px-5 bg-white dark:bg-black sm:items-start">
        <IntroWrap />
        <PostsWrap/>
        <WorksWrap/>
      </main>
    </div>
  );
}
