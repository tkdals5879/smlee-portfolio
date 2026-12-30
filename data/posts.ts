import type { Post } from "@/types/post";

// 더미 데이터. 나중에 실제 글(MDX, CMS, API 등)로 바꿀 때 이 파일만 교체하면 된다.
export const posts: Post[] = [
  {
    slug: "typescript-props",
    title: "TypeScript로 컴포넌트 props 타입 정하기",
    date: "2026-12-28",
    summary: "props 타입은 어디에 두고, 어떻게 붙이는지 정리했습니다.",
    tags: ["TypeScript", "React"],
  },
  {
    slug: "nextjs-app-router",
    title: "Next.js App Router 폴더 구조 이해하기",
    date: "2026-12-24",
    summary: "app 폴더 안의 page, layout, loading, error 파일이 하는 일을 살펴봅니다.",
    tags: ["Next.js"],
  },
  {
    slug: "tailwind-dark-mode",
    title: "Tailwind CSS로 다크 모드 만들기",
    date: "2026-12-20",
    summary: "CSS 변수와 custom-variant로 라이트/다크 색을 한 번에 관리하는 방법.",
    tags: ["Tailwind CSS"],
  },
  {
    slug: "react-state-basics",
    title: "useState 처음 써 보기",
    date: "2026-12-15",
    summary: "상태가 바뀌면 화면이 다시 그려지는 원리를 간단한 예제로 알아봅니다.",
    tags: ["React"],
  },
  {
    slug: "git-first-commit",
    title: "Git 첫 커밋까지 따라 하기",
    date: "2026-12-10",
    summary: "저장소를 만들고 첫 커밋을 남기기까지의 과정을 기록했습니다.",
    tags: ["Git"],
  },
  {
    slug: "portfolio-start",
    title: "포트폴리오 사이트를 시작하며",
    date: "2026-12-05",
    summary: "이 사이트를 만들게 된 이유와 앞으로 채워 갈 내용을 소개합니다.",
  },
];
