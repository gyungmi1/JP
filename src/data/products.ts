import type { Product } from "../components/ProductCard";

const assets = `${import.meta.env.BASE_URL}assets/`;

export const products: Product[] = [
  { name: "메도우락 500g (대과)", image: `${assets}1111a.png`, badge: "생과 신상품", rating: "4.9" },
  { name: "메도우락 500g (중과)", image: `${assets}00727.png`, badge: "생과 신상품", rating: "5" },
  { name: "메도우락 500g (소과)", image: `${assets}3333b.png`, badge: "생과 신상품", rating: "4.9" },
  { name: "메도우락 500g (특대과)", image: `${assets}55487.png`, badge: "예약판매", rating: "5" },
  { name: "듀크 500g (대과)", image: `${assets}55487.png`, badge: "생과 신상품", rating: "4.8" },
  { name: "듀크 500g (중과)", image: `${assets}596eb.png`, badge: "생과 신상품", rating: "4.9" },
  { name: "듀크 500g (소과)", image: `${assets}7777c.png`, badge: "생과 신상품", rating: "4.7" },
  { name: "듀크 500g (특대과)", image: `${assets}8888d.png`, badge: "예약판매", rating: "4.6" },
  { name: "레가시 500g (대과)", image: `${assets}9999e.png`, badge: "생과 신상품", rating: "4.5" },
  { name: "레가시 500g (중과)", image: `${assets}58819.png`, badge: "생과 신상품", rating: "4.9" },
  { name: "레가시 500g (소과)", image: `${assets}1100f.png`, badge: "생과 신상품", rating: "5" },
  { name: "레가시 500g (특대과)", image: `${assets}1200g.png`, badge: "예약판매", rating: "4.9" },
];
