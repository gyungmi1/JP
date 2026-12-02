import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/products";

const assets = `${import.meta.env.BASE_URL}assets/`;

const reviews = [
  { image: "79270.png", title: "블루베리가 탱글탱글하고 정말 맛있어요!", buyer: "구매자 서울 김*경" },
  { image: "fe273.png", title: "매일 아침 요거트에 넣어 먹어요.", buyer: "구매자 부산 박*진" },
  { image: "f3dc5.png", title: "소분해서 냉동 보관하니 편리해요.", buyer: "구매자 경기 이*원" },
];

export default function HomePage() {
  const [tab, setTab] = useState("전체");

  return (
    <>
      <section className="hero">
        <div className="content hero-content">
          <h1>올해 수확, 지금 시작</h1>
          <p>당일 수확 · 당일 발송 · 산지 직송</p>
          <Link className="primary-button" to="/detail">지금 주문하기</Link>
        </div>
      </section>

      <section className="features content" aria-label="조앤박 블루베리 특징">
        {[
          ["dc3d8.svg", "산지직송", "농장에서 소비자에게 바로"],
          ["29ab7.svg", "당일수확·택배발송", "새벽 수확 후 당일 출고"],
          ["aa0e5.svg", "농장 직영·인증", "인증 정보 (보유 시 표기)"],
          ["6656f.svg", "유료 배송 원칙", "판매하는 모든 블루베리 배송비는 유료"],
        ].map(([icon, title, text]) => (
          <article key={title}>
            <img src={`${assets}${icon}`} alt="" />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="schedule">
        <div className="content">
          <SectionTitle>이번 시즌 수확·배송 일정</SectionTitle>
          <div className="schedule-tabs" role="tablist" aria-label="수확 및 배송 일정">
            {["1 수확 기간", "2 발송 일정", "3 주문 마감", "4 품절 안내"].map((item, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={tab === item}
                className={tab === item || (!tab.includes(" ") && index === 0) ? "active" : ""}
                onClick={() => setTab(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="schedule-details">
            <article><strong>06월 ~ 07월</strong><span>시즌 한정</span></article>
            <article><strong>월~금 발송</strong><span>수확 후 당일 선별/발송</span></article>
            <article><strong>매일 <small>pm 3시</small>까지</strong><span>마감 후 주문은 다음 발송일</span></article>
            <article><strong>품절 시 판매 종료</strong><span>다음 시즌 입고 알림 신청</span></article>
          </div>
          <button className="outline-button" type="button">품절 시 입고 알림 신청</button>
        </div>
      </section>

      <section className="products content">
        <SectionTitle>대표 상품</SectionTitle>
        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard product={product} mobileFeatured={index < 4} key={`${product.name}-${index}`} />
          ))}
        </div>
        <div className="mobile-pagination">
          <strong>&lt;조앤박 Blueberry&gt;</strong>
          <span>1 2 3 4 5</span>
        </div>
      </section>

      <section className="farm-story content">
        <a className="video-thumb" href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="농장 이야기 영상 보기">
          <img src={`${assets}8b676.png`} alt="푸른 산 아래 펼쳐진 조앤박 블루베리 농장" />
          <span>▶</span>
        </a>
        <div>
          <SectionTitle>농장 이야기</SectionTitle>
          <h3>조앤박 블루베리 농장은</h3>
          <p>조앤박 블루베리는 ‘가공하지 않은 신선함’을 고집합니다.<br />매년 그해 자란 열매를 가장 맛있는 때에 따서,<br />있는 그대로의 생과로 전해드립니다.<br />꾸미지 않아도 충분한 맛, 그것이 우리가 지키는 약속입니다.</p>
          <p>수확부터 포장까지 농장에서 직접 관리합니다.</p>
          <Link className="outline-button" to="/story">농장 이야기 더 보기</Link>
        </div>
      </section>

      <section className="reviews">
        <div className="content">
          <SectionTitle action={<Link className="primary-button small" to="/review">전체 후기 보기 &gt;</Link>}>고객 후기</SectionTitle>
          <div className="review-grid">
            {reviews.map((review) => (
              <article key={review.title}>
                <img src={`${assets}${review.image}`} alt="구매 고객의 블루베리 후기 사진" />
                <div><span>★★★★★</span><small>{review.buyer}</small><h3>{review.title}</h3><p>신선하고 달콤해서 가족들과 함께 맛있게 먹고 있습니다.</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="storage-guide content">
        <SectionTitle action={<Link className="primary-button small" to="/storage">상세보기</Link>}>보관·섭취 안내</SectionTitle>
        <div className="guide-list">
          {[
            ["4ce1a.png", "세척 방법", "먹기 직전에 흐르는 물에 가볍게 씻어요"],
            ["7717a.png", "냉동 보관", "소분해서 냉동하면 오래 보관할 수 있어요"],
            ["115db.png", "먹는 방법", "그대로, 그릭 요거트에 곁들이고, 블루베리 스무디"],
          ].map(([image, title, text]) => (
            <article key={title}><img src={`${assets}${image}`} alt="" /><div><h3>{title}</h3><p>{text}</p></div></article>
          ))}
        </div>
      </section>
    </>
  );
}
