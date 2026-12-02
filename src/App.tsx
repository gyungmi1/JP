import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import StorageGuidePage from "./pages/StorageGuidePage";
import StoryPage from "./pages/StoryPage";
import ReviewPage from "./pages/ReviewPage";
import "./styles/common.css";
import "./styles/cart.css";
import "./styles/home.css";
import "./styles/product-detail.css";
import "./styles/storage.css";
import "./styles/story.css";
import "./styles/review.css";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route
            path="/storage"
            element={<StorageGuidePage />}
          />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/detail" element={<ProductDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
