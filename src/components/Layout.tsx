import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Chatbot from "./Chatbot";
import { CartProvider } from "./CartContext";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout() {
  const [chatOpen, setChatOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <CartProvider>
      <Header onChatOpen={() => setChatOpen(true)} />
      <main id="main-content"><Outlet /></main>
      <Footer />
      <button className="floating-chat" type="button" onClick={() => setChatOpen(true)}>
        <img src={`${import.meta.env.BASE_URL}assets/b9496.png`} alt="" />
        <span className="sr-only">챗봇 열기</span>
      </button>
      <Chatbot open={chatOpen} onClose={() => setChatOpen(false)} />
    </CartProvider>
  );
}
