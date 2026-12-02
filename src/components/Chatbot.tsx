import { FormEvent, useState } from "react";

type ChatbotProps = {
  open: boolean;
  onClose: () => void;
};

export default function Chatbot({ open, onClose }: ChatbotProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(["안녕하세요. 조앤박 블루베리입니다. 무엇을 도와드릴까요?"]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;
    setMessages((items) => [...items, message.trim(), "문의가 접수되었습니다. 곧 답변드릴게요."]);
    setMessage("");
  };

  if (!open) return null;

  return (
    <section className="chatbot" aria-label="챗봇 상담" aria-live="polite">
      <header>
        <div><img src={`${import.meta.env.BASE_URL}assets/b9496.png`} alt="" /><strong>조앤박 챗봇</strong></div>
        <button type="button" onClick={onClose} aria-label="챗봇 닫기">×</button>
      </header>
      <div className="chat-messages">
        {messages.map((item, index) => (
          <p className={index % 2 === 1 ? "user-message" : ""} key={`${item}-${index}`}>{item}</p>
        ))}
      </div>
      <form onSubmit={send}>
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-label="메시지"
          placeholder="메시지를 입력하세요"
        />
        <button type="submit">전송</button>
      </form>
    </section>
  );
}
