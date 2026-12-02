import { Link, useLocation } from "react-router-dom";

export default function PlaceholderPage({ title }: { title: string }) {
  const search = new URLSearchParams(useLocation().search).get("search");
  return (
    <section className="placeholder-page">
      <h1>{title}</h1>
      {search && <p>“{search}” 검색 결과를 준비 중입니다.</p>}
      <p>페이지가 준비 중입니다.</p>
      <Link to="/">메인으로 돌아가기</Link>
    </section>
  );
}
