// 글(Post) 하나의 데이터 모양
export type Post = {
  slug: string; // 주소에 쓰는 고유 이름 (/posts/[slug])
  title: string; // 제목
  date: string; // "YYYY-MM-DD" 형식
  summary: string; // 요약
  tags?: string[]; // 없어도 되는 값
};
