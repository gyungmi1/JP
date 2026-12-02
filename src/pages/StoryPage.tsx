import { Link } from "react-router-dom";

const assets = `${import.meta.env.BASE_URL}assets/`;

const promises = [
  { image: "aa111.png", title: "햇살과 물을 먼저", text: "자연의 흐름을 따라 정성껏 키웁니다." },
  { image: "bb222.png", title: "나무 위에서 익혀요", text: "잘 익은 열매를 하나씩 살펴 수확합니다." },
  { image: "cc333.png", title: "당일 수확, 신선 배송", text: "수확부터 포장까지 농장에서 직접 챙깁니다." },
];

const seasons = [
  { image: "dd444.png", title: "겨울 · 휴면", months: "12월 ~ 2월", text: "나무가 쉴 수 있도록\n다음 계절을 준비해요." },
  { image: "ee555.png", title: "봄 · 개화", months: "3월 ~ 5월", text: "꽃이 피고 열매가\n자라날 준비를 해요." },
  { image: "ff666.png", title: "초여름 · 열매", months: "5월 ~ 6월", text: "푸른 열매가 햇살을\n받으며 익어가요." },
  { image: "gg777.png", title: "여름 · 수확", months: "6월 ~ 8월", text: "잘 익은 블루베리를\n한 알 한 알 수확해요." },
  { image: "hh888.png", title: "가을 · 갈무리", months: "9월 ~ 11월", text: "나무를 돌보며\n다음 해를 준비해요." },
];

const process = [
  { image: "ii999.png", title: "수확", text: "잘 익은 열매를\n한 알씩 정성껏 따요." },
  { image: "jj123.png", title: "선별", text: "알의 상태와 크기를\n꼼꼼히 살펴요." },
  { image: "kk456.png", title: "포장", text: "신선함이 잘 전해지도록\n정성껏 포장해요." },
  { image: "ll789.png", title: "배송", text: "안전하게 담아\n고객님께 보내드려요." },
];

export default function StoryPage() {
  return (
    <div className="story-page">
      <section className="story-hero">
        <div className="story-hero-content content">
          <span>Sun Seekers</span>
          <h1>햇살을 따라 자라는<br />조앤박 블루베리 이야기</h1>
          <p>한 그루 한 그루 정성으로 키우고<br />가장 맛있는 때에 수확해 전합니다.</p>
        </div>
      </section>

      <section className="story-intro content">
        <div className="story-intro-visual">
          <div className="story-photo story-photo-main">
            <img src={`${assets}8b676.png`} alt="산자락 아래 푸르게 자라는 블루베리 농장" />
          </div>
          <div className="story-photo story-photo-detail">
            <img src={`${assets}a6e4a.png`} alt="싱싱하게 익은 블루베리 열매" />
          </div>
        </div>
        <div className="story-intro-copy">
          <span className="story-eyebrow">농장 이야기</span>
          <h2>한 알의 블루베리에<br />담고 싶었던 마음</h2>
          <p>조앤박 블루베리는 자연의 흐름에 맞춰 정성으로 키웁니다. 처음엔 가족이 좋아하는 나무 몇 그루를 심었던 작은 마음에서 시작해, 지금은 더 많은 분께 기분 좋은 블루베리를 전하고 있습니다.</p>
          <p>기교보다 기본을 지킵니다. 나무 위에서 충분히 익은 열매를 골라 따고, 신선한 맛을 그대로 전하는 것. 한 알 한 알에 담긴 마음입니다.</p>
          <div className="story-tags"><span>정성을 담아</span><span>산지 직송</span><span>신선한 수확</span></div>
          <strong>조앤박 블루베리 농장 드림</strong>
        </div>
      </section>

      <section className="story-stats" aria-label="조앤박 블루베리 농장">
        <div className="content story-stats-grid">
          <article><strong>2023년</strong><span>재배 시작</span></article>
          <article><strong>3,000평</strong><span>재배 면적</span></article>
          <article><strong>6종</strong><span>재배 품종</span></article>
          <article><strong>6월 ~ 7월</strong><span>수확 시기</span></article>
        </div>
      </section>

      <section className="story-promises">
        <div className="content">
          <header className="story-section-heading">
            <h2>조앤박이 지키는 세 가지 약속</h2>
            <p>햇살과 나무가 만든, 그 시간을 지켜냅니다.</p>
          </header>
          <div className="story-promise-grid">
            {promises.map((promise) => (
              <article className="story-promise-card" key={promise.title}>
                <div className="story-card-image">
                  <img src={`${assets}${promise.image}`} alt={promise.title} />
                </div>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-season content">
        <header className="story-section-heading">
          <h2>농장의 한 해</h2>
          <p>계절마다 나무가 하는 일, 그리고 우리가 하는 일입니다.</p>
        </header>
        <div className="story-season-grid">
          {seasons.map((season, index) => (
            <article className="story-season-card" key={season.title}>
              <span className="story-season-number">{index + 1}</span>
              <div className="story-season-image story-card-image">
                <img src={`${assets}${season.image}`} alt="" />
              </div>
              <h3>{season.title}</h3>
              <strong>{season.months}</strong>
              <p>{season.text}</p>
            </article>
          ))}
        </div>
        <p className="story-season-note">수확 시기는 기후와 작황에 따라 조금씩 달라질 수 있습니다.</p>
      </section>

      <section className="story-process content">
        <header className="story-section-heading">
          <h2>수확에서 배송까지</h2>
          <p>나무에서 식탁까지, 네 번의 손길을 거칩니다.</p>
        </header>
        <div className="story-process-grid">
          {process.map((step, index) => (
            <article className="story-process-card" key={step.title}>
              <div className="story-process-image story-card-image">
                <img src={`${assets}${step.image}`} alt={step.title} />
              </div>
              {index < process.length - 1 && <span className="story-process-arrow" aria-hidden="true">›</span>}
              <h3><span>{index + 1}</span>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <blockquote className="story-quote">
        <div className="content">
          <span aria-hidden="true">“</span>
          <p>블루베리 한 알에도 농부의 하루가<br />담겨 있다고 생각합니다. 드시는 분의<br />웃음을 떠올리며 정성껏 키우겠습니다.</p>
          <cite>조앤박 블루베리 농장 대표</cite>
          <span aria-hidden="true">”</span>
        </div>
      </blockquote>

      <section className="story-contact content">
        <h2>농장 찾아오시는 길</h2>
        <dl>
          <div><dt>주소</dt><dd>농장 주소를 입력해 주세요</dd></div>
          <div><dt>운영 시간</dt><dd>평일 00:00 ~ 00:00</dd></div>
          <div><dt>문의</dt><dd>010-2603-6801</dd></div>
          <div><dt>수확철 안내</dt><dd>방문 전 문의해 주시면 안내해 드립니다.</dd></div>
        </dl>
      </section>

      <section className="story-cta">
        <h2>올여름, 가장 맛있는 블루베리를 만나보세요</h2>
        <Link to="/product">블루베리 대표 상품 보러가기</Link>
      </section>
    </div>
  );
}
