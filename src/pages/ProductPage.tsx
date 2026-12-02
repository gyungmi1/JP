import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/products";

export default function ProductPage() {
  return (
    <section className="products product-catalog content">
      <SectionTitle>대표 상품</SectionTitle>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard product={product} mobileFeatured key={product.name} />
        ))}
      </div>
    </section>
  );
}
