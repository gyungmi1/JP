import { FormEvent, useEffect, useState } from "react";

type LoginModalProps = {
  onClose: () => void;
};

const savedIdKey = "joan-park-saved-login-id";

export default function LoginModal({ onClose }: LoginModalProps) {
  const [userId, setUserId] = useState(() => localStorage.getItem(savedIdKey) ?? "");
  const [password, setPassword] = useState("");
  const [rememberId, setRememberId] = useState(() => Boolean(localStorage.getItem(savedIdKey)));
  const [autoLogin, setAutoLogin] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (rememberId && userId.trim()) {
      localStorage.setItem(savedIdKey, userId.trim());
    } else {
      localStorage.removeItem(savedIdKey);
    }
    setNotice("로그인 서비스가 연결되지 않아 로그인을 완료할 수 없습니다.");
  };

  const showProviderNotice = (provider: string) => {
    setNotice(`${provider} 로그인은 서비스 연동 후 이용할 수 있습니다.`);
  };

  return (
    <div
      className="login-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="login-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
      >
        <button className="login-close" type="button" aria-label="로그인 창 닫기" onClick={onClose}>
          ×
        </button>
        <h2 id="login-title">로그인</h2>

        <button className="login-kakao" type="button" onClick={() => showProviderNotice("카카오")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3.5c-5.2 0-9.4 3.3-9.4 7.4 0 2.6 1.8 4.9 4.5 6.2l-.9 3.4 4.1-2.2h1.7c5.2 0 9.4-3.3 9.4-7.4s-4.2-7.4-9.4-7.4Z" />
          </svg>
          카카오로 1초만에 시작하기
        </button>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <form className="login-form" onSubmit={submitLogin}>
          <label className="login-input">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.5-3.6 3.2-5.5 7-5.5s6.5 1.9 7 5.5" />
            </svg>
            <span className="sr-only">아이디</span>
            <input
              type="text"
              name="username"
              autoComplete="username"
              placeholder="아이디"
              value={userId}
              onChange={(event) => setUserId(event.target.value)}
              autoFocus
              required
            />
          </label>

          <label className="login-input">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="10" width="14" height="11" rx="1.5" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            <span className="sr-only">비밀번호</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="비밀번호 (대소문자+숫자+특수문자 조합 8~20자리)"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                checked={rememberId}
                onChange={(event) => {
                  const checked = event.target.checked;
                  setRememberId(checked);
                  if (!checked) localStorage.removeItem(savedIdKey);
                }}
              />
              아이디 저장
            </label>
            <label>
              <input
                type="checkbox"
                checked={autoLogin}
                onChange={(event) => setAutoLogin(event.target.checked)}
              />
              자동 로그인
            </label>
          </div>

          <button className="login-submit" type="submit">
            로그인
          </button>
        </form>

        <div className="login-links" aria-label="로그인 도움말">
          <div>
            <button type="button" onClick={() => setNotice("아이디 찾기 기능은 준비 중입니다.")}>
              아이디 찾기
            </button>
            <i />
            <button type="button" onClick={() => setNotice("비밀번호 찾기 기능은 준비 중입니다.")}>
              비밀번호 찾기
            </button>
            <i />
            <button type="button" onClick={() => setNotice("회원가입 기능은 준비 중입니다.")}>
              회원가입
            </button>
          </div>
          <div>
            <button
              type="button"
              onClick={() => setNotice("비회원 주문 조회 기능은 준비 중입니다.")}
            >
              비회원 주문 조회
            </button>
            <i />
            <button
              type="button"
              onClick={() => setNotice("수취인으로 찾기 기능은 준비 중입니다.")}
            >
              수취인으로 찾기
            </button>
          </div>
        </div>

        {notice && (
          <p className="login-notice" role="status">
            {notice}
          </p>
        )}

        <div className="login-divider login-social-divider">
          <span>OR</span>
        </div>
        <div className="login-socials" aria-label="간편 로그인">
          <button
            className="login-naver"
            type="button"
            aria-label="네이버로 로그인"
            onClick={() => showProviderNotice("네이버")}
          >
            N
          </button>
          <button
            className="login-apple"
            type="button"
            aria-label="Apple로 로그인"
            onClick={() => showProviderNotice("Apple")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.8 12.7c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7s-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.5.6 1.7-1 2.3-2a9 9 0 0 0 1-2.1 3.3 3.3 0 0 1-1.8-3.2ZM14.9 6.7a3.6 3.6 0 0 0 .8-2.6 3.7 3.7 0 0 0-2.4 1.2 3.4 3.4 0 0 0-.8 2.5 3.1 3.1 0 0 0 2.4-1.1Z" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
