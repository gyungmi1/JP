import { Link } from "react-router-dom";
import { useCart } from "../components/CartContext";

export default function CartPage() {
  const { items, itemCount, removeItem, changeQuantity } = useCart();

  return (
    <section className="cart-page content">
      <h1>장바구니</h1>
      {items.length === 0 ? (
        <div className="cart-empty">
          <p>장바구니가 비어 있습니다.</p>
          <Link className="cart-continue" to="/">상품 보러 가기</Link>
        </div>
      ) : (
        <>
          <p className="cart-summary">담긴 상품 {itemCount}개</p>
          <ul className="cart-items">
            {items.map((item) => (
              <li className="cart-item" key={item.name}>
                <img src={item.image} alt={`${item.name} 블루베리`} />
                <div className="cart-item-info">
                  <span>{item.badge}</span>
                  <h2>{item.name}</h2>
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
                        onChange={(event) => changeQuantity(item.name, Number(event.target.value))}
                      >
                        {Array.from({ length: 10 }, (_, index) => index + 1).map((quantity) => (
                          <option key={quantity} value={quantity}>{quantity}</option>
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
                    <button
                      className="cart-remove"
                      type="button"
                      onClick={() => removeItem(item.name)}
                    >
                      삭제
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-footer">
            <Link className="cart-continue" to="/product">쇼핑 계속하기</Link>
            <p>주문 및 결제는 상품 상세 페이지에서 진행해 주세요.</p>
          </div>
        </>
      )}
    </section>
  );
}
