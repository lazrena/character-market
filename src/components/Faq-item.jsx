// Faq-item.jsx
import { useId, useState } from "react";

export default function FaqItem({ question, answer, isFirst }) {
  // 눌러서 펼치는 구역인 것을 알 수 있게 첫 질문만 펼친 채로 시작합니다.
  const [isOpen, setIsOpen] = useState(isFirst);
  const answerId = useId();

  function handleQuestionClick() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-item__question"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={handleQuestionClick}
      >
        <span className="faq-item__question-text">{question}</span>
        <span className="faq-item__arrow" aria-hidden="true">
          ›
        </span>
      </button>
      <p id={answerId} className="faq-item__answer" hidden={!isOpen}>
        {answer}
      </p>
    </div>
  );
}
