import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../components/CartContext";
import { products } from "../data/products";

const variants = [
  { label: "대과", product: products[0] },
  { label: "중과", product: products[1] },
  { label: "소과", product: products[2] },
  { label: "특대과 (예약)", product: products[3] },
];

const features = [
  { image: "dc3d8.svg", title: "산지직송", text: "농장에서 소비자에게 바로" },
  { image: "29ab7.svg", title: "당일수확·택배발송", text: "새벽 수확 후 당일 출고" },
  { image: "aa0e5.svg", title: "농장 직영·인증", text: "인증 정보 (보유 시 표기)" },
  { image: "6656f.svg", title: "유료 배송 원칙", text: "판매하는 모든 블루베리 배송비는 유료" },
];

const shippingNotes = [
  "수확 후 선별·포장해 택배로 발송합니다.",
  "월~금 발송하며 토·일·공휴일은 발송하지 않습니다.",
  "오후 3시까지 결제 완료된 주문은 당일 출고되며, 이후 주문은 다음 발송일에 출고됩니다.",
  "출고 후 1~2일 내 도착하며, 도서·산간 지역은 배송이 더 걸릴 수 있습니다.",
  "상품 금액과 관계없이 배송비가 부과되며, 도서·산간 지역은 추가 배송비가 발생할 수 있습니다.",
  "기상 악화 등 수확 상황에 따라 발송이 늦어질 경우 별도로 안내드립니다.",
  "예약판매 상품은 안내된 수확·발송 시기에 맞춰 순차 발송합니다.",
  "상품 수령 후 상태를 확인하고 바로 냉장 보관해 주세요.",
];

const returnNotes = [
  "블루베리는 신선식품으로 단순 변심에 의한 교환·반품이 어렵습니다.",
  "상품에 문제가 있으면 수령 당일, 늦어도 24시간 이내에 문의해 주세요.",
  "접수 시 포장 상태와 문제 부위가 잘 보이는 사진을 함께 보내주세요.",
  "오배송, 파손, 심한 물러짐 등 상품 문제가 확인되면 교환 또는 환불해 드립니다.",
  "단순 변심, 수령 후 보관 부주의, 접수 기한이 지난 경우 교환·환불이 어려울 수 있습니다.",
  "열매 표면의 흰 가루(과분)는 신선함을 보여주는 자연스러운 현상입니다.",
  "접수 내용을 확인한 뒤 영업일 기준 1일 이내에 처리 방법을 안내드립니다.",
];

const mainProductImage = `${import.meta.env.BASE_URL}assets/111aa.png`;
const galleryImages = [
  `${import.meta.env.BASE_URL}assets/11aaa.png`,
  `${import.meta.env.BASE_URL}assets/22aaa.png`,
  `${import.meta.env.BASE_URL}assets/33aaa.png`,
  `${import.meta.env.BASE_URL}assets/44aaa.png`,
];
const storyImage = `${import.meta.env.BASE_URL}assets/8b676.png`;

export default function ProductDetailPage() {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedImage, setSelectedImage] = useState(mainProductImage);
  const [quantity, setQuantity] = useState(1);
  const [notifyMessage, setNotifyMessage] = useState("");
  const { addItem } = useCart();
  const navigate = useNavigate();
  const currentVariant = variants[selectedVariant];

  const selectVariant = (index: number) => {
    setSelectedVariant(index);
  };

  const addSelectedProduct = () => {
    for (let index = 0; index < quantity; index += 1) {
      addItem(currentVariant.product);
    }
    navigate("/cart");
  };

  return (
    <div className="product-detail">
      <nav className="product-detail-breadcrumb content" aria-label="현재 위치">
        <Link to="/">홈</Link>
        <span aria-hidden="true">›</span>
        <Link to="/product">블루베리 대표 상품</Link>
        <span aria-hidden="true">›</span>
        <span>메도우락 500g</span>
      </nav>

      <section className="product-detail-main content">
        <div className="product-detail-gallery">
          <div className="product-detail-image">
            <img src={selectedImage} alt="메도우락 블루베리 500g" />
            <span className="product-detail-badge">{currentVariant.product.badge}</span>
          </div>
          <div className="product-detail-thumbnails" aria-label="상품 이미지 선택">
            {galleryImages.map((image, index) => (
              <button
                type="button"
                className={selectedImage === image ? "is-selected" : ""}
                aria-label={`상품 이미지 ${index + 1}`}
                aria-pressed={selectedImage === image}
                onClick={() => setSelectedImage(image)}
                key={image}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-detail-summary">
          <span className="product-detail-category">생과 블루베리</span>
          <h1>메도우락 블루베리 500g</h1>
          <p className="product-detail-subtitle">Meadowlark · 당일 수확 · 산지 직송</p>
          <Link className="product-detail-rating" to="/review">
            <strong>★ 4.9</strong> (000건 리뷰) · 구매 000+
          </Link>

          <div className="product-detail-price">
            <strong>00,000원</strong>
            <span>100g당 0,000원</span>
          </div>

          <dl className="product-detail-shipping">
            <div>
              <dt>수확 시기</dt>
              <dd>06월 ~ 07월 (시즌 한정)</dd>
            </div>
            <div>
              <dt>배송 방법</dt>
              <dd>월~금 발송 · 택배 (주문 후 당일 출고)</dd>
            </div>
            <div>
              <dt>배송비</dt>
              <dd>유료 배송 (상품 금액과 관계없이 부과)</dd>
            </div>
          </dl>

          <fieldset className="product-detail-size">
            <legend>사이즈 선택</legend>
            <div>
              {variants.map((variant, index) => (
                <button
                  type="button"
                  className={selectedVariant === index ? "is-selected" : ""}
                  aria-pressed={selectedVariant === index}
                  onClick={() => selectVariant(index)}
                  key={variant.label}
                >
                  {variant.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="product-detail-order">
            <span>수량</span>
            <div className="product-detail-order-row">
              <div className="product-detail-quantity" aria-label="상품 수량">
                <button
                  type="button"
                  aria-label="수량 줄이기"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  −
                </button>
                <output>{quantity}</output>
                <button
                  type="button"
                  aria-label="수량 늘리기"
                  disabled={quantity >= 10}
                  onClick={() => setQuantity((value) => Math.min(10, value + 1))}
                >
                  +
                </button>
              </div>
              <p>
                총 상품금액 <strong>00,000원</strong>
              </p>
            </div>
          </div>

          <div className="product-detail-actions">
            <button type="button" className="product-detail-cart" onClick={addSelectedProduct}>
              장바구니 담기
            </button>
            <button type="button" className="product-detail-buy" onClick={addSelectedProduct}>
              바로구매
            </button>
            <button
              type="button"
              className="product-detail-notify"
              onClick={() => setNotifyMessage("입고 알림 신청은 고객센터로 문의해 주세요.")}
            >
              품절 시 입고 알림 신청
            </button>
          </div>
          {notifyMessage && (
            <p className="product-detail-notice" role="status">
              {notifyMessage}
            </p>
          )}
        </div>
      </section>

      <nav className="product-detail-tabs" aria-label="상품 상세 메뉴">
        <a href="#product-information">상품(품종) 정보</a>
        <a href="#shipping-notice">배송 · 교환 안내</a>
        <a href="#product-reviews">후기 (62)</a>
      </nav>

      <section className="features content" aria-label="조앤박 블루베리 특징">
        {features.map((feature) => (
          <article key={feature.title}>
            <img src={`${import.meta.env.BASE_URL}assets/${feature.image}`} alt="" />
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="product-detail-story content" id="product-information">
        <div className="product-detail-story-image">
          <img src={storyImage} alt="햇살 아래 자라는 블루베리 농장" />
        </div>
        <div className="product-detail-story-copy">
          <span>VARIETY STORY</span>
          <h2>메도우락, 이런 블루베리예요</h2>
          <h3>메도우락 품종의 매력</h3>
          <p>햇살과 바람을 맞으며 천천히 익힌 블루베리를 알맞은 때에 수확합니다.</p>
          <p>산뜻한 단맛과 탄탄한 과육, 한 알 한 알 살아 있는 풍미를 느껴보세요.</p>
          <p>수확부터 선별과 포장까지 농장에서 정성껏 준비해 보내드립니다.</p>
          <div className="product-detail-tags">
            <span>당일 수확</span>
            <span>산지 직송</span>
            <span>메도우락</span>
          </div>
        </div>
      </section>

      <section className="product-detail-specs">
        <div className="product-detail-specs-inner content">
          <div>
            <h2>맛 · 식감 지표</h2>
            {[
              ["당도", "76%"],
              ["산도", "50%"],
              ["과육 단단함", "81%"],
              ["크기", "86%"],
            ].map(([label, amount]) => (
              <div className="product-detail-meter" key={label}>
                <span>{label}</span>
                <div>
                  <i style={{ width: amount }} />
                </div>
              </div>
            ))}
          </div>
          <div>
            <h2>상품 정보</h2>
            <dl className="product-detail-facts">
              <div>
                <dt>품종</dt>
                <dd>메도우락 (Meadowlark)</dd>
              </div>
              <div>
                <dt>중량</dt>
                <dd>500g (사이즈 선택)</dd>
              </div>
              <div>
                <dt>원산지</dt>
                <dd>국내산 조앤박 농장</dd>
              </div>
              <div>
                <dt>수확 시기</dt>
                <dd>06월 ~ 07월</dd>
              </div>
              <div>
                <dt>보관 방법</dt>
                <dd>냉장 보관 · 장기 보관 시 냉동</dd>
              </div>
              <div>
                <dt>소비 기한</dt>
                <dd>수령 후 가급적 빠른 섭취</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="product-detail-sizing content" aria-labelledby="product-size-heading">
        <div className="product-detail-section-title">
          <h2 id="product-size-heading">사이즈 가이드</h2>
          <p>알 크기를 확인하고 고르세요</p>
        </div>
        <div className="product-detail-size-guide">
          {variants.map((variant, index) => (
            <button
              type="button"
              className={selectedVariant === index ? "is-selected" : ""}
              aria-pressed={selectedVariant === index}
              onClick={() => selectVariant(index)}
              key={variant.label}
            >
              <span className={`product-detail-berry product-detail-berry-${index + 1}`} />
              <strong>{variant.label.replace(" (예약)", "")}</strong>
              <small>
                {["지름 18mm 이상", "지름 16~18mm", "지름 14~16mm", "지름 20mm 이상"][index]}
              </small>
              <em>{index === 3 ? "예약판매" : "생과 · 산지 직송"}</em>
            </button>
          ))}
        </div>
      </section>

      <section className="product-detail-reviews content" id="product-reviews">
        <div>
          <span>REAL REVIEW</span>
          <h2>고객님들의 생생한 후기</h2>
          <p>
            <strong>★ 4.9</strong> · 전체 후기 62건
          </p>
        </div>
        <Link to="/review">
          후기 전체 보기 <span aria-hidden="true">›</span>
        </Link>
      </section>

      <section className="product-detail-notices" id="shipping-notice">
        <h2>Notice</h2>
        <div className="product-detail-notice-section">
          <h3>배송 안내</h3>
          <ol>
            {shippingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ol>
        </div>
        <div className="product-detail-notice-section">
          <h3>반품 안내 (신선식품 유의사항)</h3>
          <ol start={9}>
            {returnNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ol>
          <p className="product-detail-notice-footnote">
            배송 안내와 반품 안내를 확인한 후 상품을 주문해 주세요.
          </p>
        </div>
      </section>
    </div>
  );
}
