import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../components/CartContext";

export default function CartPage() {
  const { items, itemCount, removeItem, changeQuantity } = useCart();
  const [notice, setNotice] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentNotice, setPaymentNotice] = useState("");

  useEffect(() => {
    if (!checkoutOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCheckoutOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [checkoutOpen]);

  const submitCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) {
      setPaymentNotice("결제 전에 장바구니에 상품을 담아 주세요.");
      return;
    }
    setPaymentNotice("실제 결제는 진행되지 않았습니다. 결제 서비스 연동이 필요합니다.");
  };

  return (
    <section className="cart-page content">
      <header className="cart-page-header">
        <div>
          <span className="cart-eyebrow">YOUR ORDER</span>
          <h1>장바구니</h1>
          <p>담으신 상품과 주문 정보를 확인해 주세요.</p>
        </div>
        <ol className="cart-steps" aria-label="주문 진행 단계">
          <li className="is-current">
            <span>01</span> 장바구니
          </li>
          <li>
            <span>02</span> 주문/결제
          </li>
          <li>
            <span>03</span> 주문완료
          </li>
        </ol>
      </header>

      <div className="cart-main">
        <div className="cart-delivery">
          <div className="cart-delivery-heading">
            <h2>일반배송</h2>
            <span>{itemCount}개 상품</span>
          </div>
          {items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6" />
                  <circle cx="10" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
              </span>
              <p>
                장바구니에 담긴 상품이 없습니다.
                <br />
                대표 상품을 둘러보고 마음에 드는 상품을 담아 보세요.
              </p>
              <Link className="cart-continue" to="/product">
                쇼핑 계속하기
              </Link>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {items.map((item) => (
                  <li className="cart-item" key={item.name}>
                    <img
                      className="cart-item-image"
                      src={item.image}
                      alt={`${item.name} 블루베리`}
                    />
                    <div className="cart-item-info">
                      <div className="cart-item-topline">
                        <span className="cart-item-badge">{item.badge}</span>
                        <button
                          className="cart-remove"
                          type="button"
                          aria-label={`${item.name} 삭제`}
                          onClick={() => removeItem(item.name)}
                        >
                          삭제
                        </button>
                      </div>
                      <h3>{item.name}</h3>
                      <p>당일 수확 · 산지 직송</p>
                      <div className="cart-item-controls">
                        <div className="quantity-control" aria-label={`${item.name} 수량`}>
                          <button
                            type="button"
                            aria-label="수량 줄이기"
                            disabled={item.quantity <= 1}
                            onClick={() => changeQuantity(item.name, item.quantity - 1)}
                          >
                            −
                          </button>
                          <select
                            aria-label={`${item.name} 수량 선택`}
                            value={item.quantity}
                            onChange={(event) =>
                              changeQuantity(item.name, Number(event.target.value))
                            }
                          >
                            {Array.from({ length: 10 }, (_, index) => index + 1).map((quantity) => (
                              <option key={quantity} value={quantity}>
                                {quantity}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            aria-label="수량 늘리기"
                            disabled={item.quantity >= 10}
                            onClick={() => changeQuantity(item.name, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <Link className="cart-continue cart-item-continue" to="/product">
                쇼핑 계속하기
              </Link>
            </>
          )}
        </div>

        <aside className="cart-order" aria-label="주문 정보">
          <div className="cart-order-inner">
            <h2>주문정보</h2>
            <dl className="cart-order-lines">
              <div>
                <dt>주문 금액</dt>
                <dd>
                  <strong>0</strong> 원
                </dd>
              </div>
              <div>
                <dt>배송비</dt>
                <dd>
                  <strong>0</strong> 원
                </dd>
              </div>
            </dl>
            <div className="cart-order-total">
              <strong>총 결제 예정금액</strong>
              <span>
                <b>0</b> 원
              </span>
            </div>
            <div className="cart-order-actions">
              <button
                className="cart-gift-button"
                type="button"
                onClick={() => setNotice("선물하기 기능은 준비 중입니다.")}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 10h18v11H3zM2 7h20v4H2zM12 7v14M12 7H8.5a2.5 2.5 0 1 1 2.2-3.7L12 5l1.3-1.7A2.5 2.5 0 1 1 15.5 7H12Z" />
                </svg>
                선물하기
              </button>
              <button
                className="cart-checkout-button"
                type="button"
                onClick={() => {
                  setPaymentNotice("");
                  setCheckoutOpen(true);
                }}
              >
                결제하기
              </button>
              {notice && (
                <p className="cart-order-notice" role="status">
                  {notice}
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {checkoutOpen && (
        <div
          className="checkout-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCheckoutOpen(false);
          }}
        >
          <section
            className="checkout-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <header className="checkout-header">
              <div>
                <span className="cart-eyebrow">ORDER & PAYMENT</span>
                <h2 id="checkout-title">주문/결제</h2>
              </div>
              <button
                type="button"
                className="checkout-close"
                aria-label="결제창 닫기"
                onClick={() => setCheckoutOpen(false)}
              >
                ×
              </button>
            </header>

            <form className="checkout-form" onSubmit={submitCheckout}>
              <div className="checkout-fields">
                <section className="checkout-section">
                  <h3>
                    <span>01</span> 주문자 정보
                  </h3>
                  <div className="checkout-field-grid">
                    <label>
                      주문자명
                      <input
                        name="buyer"
                        autoComplete="name"
                        placeholder="이름을 입력해 주세요"
                        required
                      />
                    </label>
                    <label>
                      연락처
                      <input
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="010-0000-0000"
                        required
                      />
                    </label>
                  </div>
                </section>

                <section className="checkout-section">
                  <h3>
                    <span>02</span> 배송지 정보
                  </h3>
                  <div className="checkout-field-grid">
                    <label>
                      받는 분
                      <input
                        name="recipient"
                        autoComplete="shipping name"
                        placeholder="받는 분 이름"
                        required
                      />
                    </label>
                    <label>
                      연락처
                      <input
                        name="recipientPhone"
                        type="tel"
                        autoComplete="shipping tel"
                        placeholder="010-0000-0000"
                        required
                      />
                    </label>
                    <label className="checkout-field-wide">
                      배송 주소
                      <input
                        name="address"
                        autoComplete="shipping street-address"
                        placeholder="주소를 입력해 주세요"
                        required
                      />
                    </label>
                    <label className="checkout-field-wide">
                      배송 요청사항
                      <select name="deliveryRequest" defaultValue="">
                        <option value="">요청사항을 선택해 주세요</option>
                        <option value="문앞">문 앞에 놓아 주세요</option>
                        <option value="경비실">경비실에 맡겨 주세요</option>
                        <option value="연락">배송 전 연락해 주세요</option>
                      </select>
                    </label>
                  </div>
                </section>

                <section className="checkout-section">
                  <h3>
                    <span>03</span> 결제 수단
                  </h3>
                  <div className="checkout-payment-options">
                    <label>
                      <input type="radio" name="paymentMethod" value="card" defaultChecked />{" "}
                      신용/체크카드
                    </label>
                    <label>
                      <input type="radio" name="paymentMethod" value="bank" /> 계좌이체
                    </label>
                    <label>
                      <input type="radio" name="paymentMethod" value="transfer" /> 무통장입금
                    </label>
                  </div>
                </section>
              </div>

              <aside className="checkout-summary">
                <h3>결제 금액</h3>
                <div>
                  <span>상품 수량</span>
                  <strong>{itemCount}개</strong>
                </div>
                <div>
                  <span>주문 금액</span>
                  <strong>0원</strong>
                </div>
                <div>
                  <span>배송비</span>
                  <strong>0원</strong>
                </div>
                <p className="checkout-total">
                  <span>총 결제 금액</span>
                  <strong>0원</strong>
                </p>
                <p className="checkout-price-note">
                  상품 가격 정보가 설정되면 결제 금액에 반영됩니다.
                </p>
                <button className="checkout-submit" type="submit">
                  결제 요청하기
                </button>
                <button
                  className="checkout-cancel"
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                >
                  장바구니로 돌아가기
                </button>
                {paymentNotice && (
                  <p className="checkout-notice" role="status">
                    {paymentNotice}
                  </p>
                )}
              </aside>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
