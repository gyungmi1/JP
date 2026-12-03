import { FormEvent, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import LoginModal from "./LoginModal";
import Logo from "./Logo";

const menus = [
  {
    label: "블루베리 대표 상품",
    path: "/product",
    children: ["메도우락", "듀크", "레가시"],
  },
  { label: "블루베리 보관·섭취 안내", path: "/storage", children: [] },
  { label: "농장 이야기", path: "/story", children: [] },
];

type HeaderProps = {
  onChatOpen: () => void;
};

export default function Header({ onChatOpen }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { itemCount } = useCart();

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return;
    navigate("/detail");
    setSearchOpen(false);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="주요 메뉴">
            {menus.map((menu) => (
              <div className="nav-group" key={menu.path}>
                <NavLink to={menu.path}>{menu.label}</NavLink>
                {menu.children.length > 0 && (
                  <div className="dropdown">
                    {menu.children.map((child) => (
                      <NavLink to={menu.path} key={child}>
                        {child}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button className="nav-chat" type="button" onClick={onChatOpen}>
              챗봇
            </button>
          </nav>
          <div className="header-actions">
            <button type="button" onClick={() => setSearchOpen((value) => !value)}>
              <img src={`${import.meta.env.BASE_URL}assets/842e0.svg`} alt="" />
              <span>검색</span>
            </button>
            <button type="button" onClick={() => setLoginOpen(true)}>
              <img src={`${import.meta.env.BASE_URL}assets/7122f.svg`} alt="" />
              <span>로그인</span>
            </button>
            <Link className="cart-link" to="/cart" aria-label={`장바구니 ${itemCount}개`}>
              <img src={`${import.meta.env.BASE_URL}assets/ff35e.svg`} alt="" />
              <span>장바구니</span>
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </Link>
          </div>
          <button
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-expanded={menuOpen}
            aria-label="메뉴 열기"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>

        {searchOpen && (
          <form className="search-panel" onSubmit={submitSearch}>
            <label htmlFor="site-search">상품 검색</label>
            <input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="검색어를 입력하세요"
              autoFocus
            />
            <button type="submit">검색</button>
          </form>
        )}

        <div className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}>
          <nav aria-label="모바일 메뉴">
            {menus.map((menu, index) => (
              <div className="mobile-menu" key={menu.path}>
                <div>
                  <NavLink to={menu.path} onClick={() => setMenuOpen(false)}>
                    {menu.label}
                  </NavLink>
                  {menu.children.length > 0 && (
                    <button
                      type="button"
                      aria-label={`${menu.label} 하위 메뉴`}
                      aria-expanded={openAccordion === index}
                      onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                    >
                      {openAccordion === index ? "−" : "+"}
                    </button>
                  )}
                </div>
                {menu.children.length > 0 && openAccordion === index && (
                  <ul>
                    {menu.children.map((child) => (
                      <li key={child}>
                        <NavLink to={menu.path} onClick={() => setMenuOpen(false)}>
                          {child}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <button
              className="mobile-chat"
              type="button"
              onClick={() => {
                setLoginOpen(true);
                setMenuOpen(false);
              }}
            >
              로그인
            </button>
            <button
              className="mobile-chat"
              type="button"
              onClick={() => {
                onChatOpen();
                setMenuOpen(false);
              }}
            >
              챗봇 상담
            </button>
          </nav>
        </div>
      </header>
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </>
  );
}
