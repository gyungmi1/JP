import { useState } from "react";
import { Link } from "react-router-dom";

const assets = `${import.meta.env.BASE_URL}assets/`;
const reviews = [
  {
    id: 1,
    image: "3be31.png",
    reviewer: "김지현",
    date: "2025.06.18",
    rating: 5,
    title: "배송도 빠르고 블루베리도 최고!",
    body: "주문하고 다음 날 바로 도착했어요. 알도 통통하고 신선해서 블루베리의 상큼한 맛을 잘 느꼈습니다. 또 주문해서 신선하게 먹을게요.",
    tags: ["새콤달콤", "빠른 배송", "신선해요"],
    helpful: 28,
    comments: 0,
    photo: true,
  },
  {
    id: 2,
    image: "910d6.png",
    reviewer: "이윤호",
    date: "2025.11.18",
    rating: 5,
    title: "배송도 빠르고 너무 블루베리 처음!!",
    body: "주문하고 다음 날 바로 도착했어요. 포장도 꼼꼼하고 블루베리 상태가 정말 좋네요. 맛도 달고 신선해 다음에도 주문하려고요.",
    tags: ["새콤달콤", "빠른 배송", "선물하기 좋아요"],
    helpful: 28,
    comments: 0,
    photo: true,
  },
  {
    id: 3,
    image: "fe273.png",
    reviewer: "박서영",
    date: "2025.11.15",
    rating: 5,
    title: "요거트에 넣어 먹으니 최고예요!",
    body: "매일 아침 요거트에 블루베리를 넣어 먹는데 너무 맛있어요. 알도 크고 탱글해서 아이들도 잘 먹어요.",
    tags: ["요거트와 함께", "아이들도 좋아해요"],
    helpful: 21,
    comments: 1,
    photo: true,
  },
  {
    id: 4,
    image: "79270.png",
    reviewer: "정민정",
    date: "2025.11.12",
    rating: 5,
    title: "항상 믿고 주문하는 곳이에요.",
    body: "블루베리 품질이 정말 좋고, 포장도 꼼꼼해요. 신선한 블루베리를 찾는 분께 추천합니다.",
    tags: ["신선해요", "포장이 꼼꼼해요"],
    helpful: 15,
    comments: 0,
    photo: true,
  },
  {
    id: 5,
    image: "a6e2a.png",
    reviewer: "최은지",
    date: "2025.11.08",
    rating: 4,
    title: "알이 크고 달콤해서 만족합니다.",
    body: "간식으로 먹기 좋아요. 깨끗하게 포장되어 도착했고 가족들과 맛있게 나눠 먹었습니다.",
    tags: ["달콤해요", "재구매할게요"],
    helpful: 12,
    comments: 0,
    photo: false,
  },
  {
    id: 6,
    image: "55487.png",
    reviewer: "한수진",
    date: "2025.11.03",
    rating: 5,
    title: "신선하고 포장도 깔끔해요.",
    body: "블루베리 상태가 좋고 한 알씩 탱글탱글해요. 아침마다 가족들과 잘 먹고 있습니다.",
    tags: ["신선해요", "포장이 꼼꼼해요"],
    helpful: 9,
    comments: 0,
    photo: false,
  },
];

const photoGallery = [
  "3be31.png",
  "a6e2a.png",
  "55487.png",
  "79270.png",
  "fe273.png",
  "00727.png",
  "596ed.png",
  "910d6.png",
  "a6e3a.png",
];

type ReviewFilter = "all" | "photo" | "text";

export default function ReviewPage() {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [sortBy, setSortBy] = useState<"newest" | "helpful">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [likedReviewIds, setLikedReviewIds] = useState<number[]>([]);

  const filteredReviews = reviews
    .filter((review) => {
      if (filter === "photo") return review.photo;
      if (filter === "text") return !review.photo;
      return true;
    })
    .sort((first, second) =>
      sortBy === "helpful"
        ? second.helpful - first.helpful
        : Date.parse(second.date) - Date.parse(first.date),
    );
  const pageSize = 4;
  const pageCount = Math.max(1, Math.ceil(filteredReviews.length / pageSize));
  const pageReviews = filteredReviews.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const changeFilter = (nextFilter: ReviewFilter) => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

  const toggleLike = (reviewId: number) => {
    setLikedReviewIds((current) =>
      current.includes(reviewId)
        ? current.filter((id) => id !== reviewId)
        : [...current, reviewId],
    );
  };

  return (
    <div className="review-page">
      <section className="review-hero">
        <div className="content review-hero-content">
          <span>CUSTOMER REVIEW</span>
          <h1>구매 후기</h1>
          <p>직접 드셔보신 고객님들의 생생한 후기를 확인해보세요.<br />좋은 품질의 블루베리로 건강한 하루를 전해드립니다.</p>
        </div>
      </section>

      <div className="content review-layout">
        <main className="review-main">
          <section className="review-overview" aria-label="고객 만족도">
            <div className="review-score">
              <span>고객 만족도</span>
              <strong>4.8 <span aria-label="별 다섯 개">★★★★★</span></strong>
              <small>전체 리뷰 1,248건</small>
            </div>
            <div className="review-score-bars">
              {[["5점", "92%"], ["4점", "6%"], ["3점", "2%"], ["2점", "0%"], ["1점", "0%"]].map(([label, percent]) => (
                <div className="review-score-row" key={label}>
                  <span>{label}</span>
                  <div><i style={{ width: percent }} /></div>
                  <small>{percent}</small>
                </div>
              ))}
            </div>
            <div className="review-benefits">
              <p><span>✿</span><strong>신선한 품질</strong><small>농장에서 정성껏 키워요</small></p>
              <p><span>▣</span><strong>빠른 배송</strong><small>수확 후 빠르게 보내드려요</small></p>
              <p><span>♡</span><strong>재구매 의사</strong><small>정직한 품질로 보답해요</small></p>
            </div>
          </section>

          <div className="review-controls">
            <div className="review-filters" role="group" aria-label="후기 유형">
              {[
                ["all", "전체 (1,248)"],
                ["photo", "포토 후기 (892)"],
                ["text", "일반 후기 (356)"],
              ].map(([value, label]) => (
                <button
                  type="button"
                  className={filter === value ? "active" : ""}
                  aria-pressed={filter === value}
                  onClick={() => changeFilter(value as ReviewFilter)}
                  key={value}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="review-sort">
              <span className="sr-only">후기 정렬</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value as "newest" | "helpful")}>
                <option value="newest">최신순</option>
                <option value="helpful">도움순</option>
              </select>
            </label>
          </div>

          <div className="review-list">
            {pageReviews.map((review) => {
              const isLiked = likedReviewIds.includes(review.id);
              return (
                <article className="review-entry" key={review.id}>
                  <div className="review-avatar" aria-hidden="true">{review.reviewer.slice(0, 1)}</div>
                  <div className="review-entry-content">
                    <div className="review-author">
                      <strong>{review.reviewer}</strong>
                      <time>{review.date}</time>
                    </div>
                    <p className="review-stars" aria-label={`${review.rating}점`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
                    <h2>{review.title}</h2>
                    <p className="review-body">{review.body}</p>
                    <div className="review-tags">{review.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
                  </div>
                  <div className="review-entry-aside">
                    {review.photo && (
                      <div className="review-entry-image">
                        <img src={`${assets}${review.image}`} alt={`${review.reviewer}님의 블루베리 후기 사진`} />
                      </div>
                    )}
                    <div className="review-reactions">
                      <button
                        type="button"
                        aria-pressed={isLiked}
                        onClick={() => toggleLike(review.id)}
                      >
                        ♡ {review.helpful + (isLiked ? 1 : 0)}
                      </button>
                      <span>▢ {review.comments}</span>
                    </div>
                  </div>
                </article>
              );
            })}
            {pageReviews.length === 0 && <p className="review-empty">표시할 후기가 없습니다.</p>}
          </div>

          <nav className="review-pagination" aria-label="후기 페이지">
            <button type="button" aria-label="이전 페이지" disabled={currentPage === 1} onClick={() => setCurrentPage((page) => page - 1)}>‹</button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
              <button
                type="button"
                className={currentPage === page ? "active" : ""}
                aria-current={currentPage === page ? "page" : undefined}
                onClick={() => setCurrentPage(page)}
                key={page}
              >
                {page}
              </button>
            ))}
            <button type="button" aria-label="다음 페이지" disabled={currentPage === pageCount} onClick={() => setCurrentPage((page) => page + 1)}>›</button>
          </nav>
        </main>

        <aside className="review-sidebar">
          <section className="review-feature">
            <div className="review-feature-image">
              <img src={`${assets}a6e3a.png`} alt="그릇에 담긴 신선한 블루베리" />
              <div><span>REAL REVIEW</span><strong>고객님들의<br />진짜 후기</strong></div>
            </div>
          </section>
          <section className="review-gallery">
            <header><h2>포토 후기 모아보기</h2><span>더보기 ›</span></header>
            <div className="review-gallery-grid">
              {photoGallery.map((image, index) => (
                <div className="review-gallery-image" key={`${image}-${index}`}>
                  <img src={`${assets}${image}`} alt={`블루베리 포토 후기 ${index + 1}`} />
                </div>
              ))}
            </div>
          </section>
          <section className="review-faq">
            <header><h2>자주 묻는 질문</h2><Link to="/storage">더보기 ›</Link></header>
            <Link to="/storage">블루베리는 언제 수확하나요? <span>›</span></Link>
            <Link to="/storage">배송은 얼마나 걸리나요? <span>›</span></Link>
            <Link to="/storage">받자마자 어떻게 보관하나요? <span>›</span></Link>
            <Link to="/storage">과일만 씻어도 괜찮나요? <span>›</span></Link>
          </section>
          <section className="review-product-cta">
            <span aria-hidden="true">✦</span>
            <p>지금, 신선한 블루베리를<br />경험해보세요!</p>
            <Link to="/product">상품 보러가기 <span>→</span></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
