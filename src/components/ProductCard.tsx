import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

export type Product = {
  name: string;
  image: string;
  badge: string;
  rating: string;
};

export default function ProductCard({ product, mobileFeatured = false }: { product: Product; mobileFeatured?: boolean }) {
  const { addItem } = useCart();
  const navigate = useNavigate();

  const addToCart = () => {
    addItem(product);
    navigate("/cart");
  };

  return (
    <article className={`product-card ${mobileFeatured ? "mobile-featured" : ""}`}>
      <Link className="product-image" to="/detail">
        <img src={product.image} alt={`${product.name} 블루베리`} />
        <span>{product.badge}</span>
      </Link>
      <div className="product-info">
        <Link to="/detail"><h3>{product.name}</h3></Link>
        <p>당일 수확 · 산지 직송</p>
        <div className="price"><strong>00,000원</strong><small>100g당 0,000원</small></div>
        <Link className="rating" to="/review">★ {product.rating} (000)</Link>
        <div className="product-actions">
          <button type="button" onClick={addToCart}>담기</button>
          <Link to="/detail">바로구매</Link>
        </div>
      </div>
    </article>
  );
}
