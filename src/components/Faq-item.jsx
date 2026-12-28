// Faq-item.jsx
import { useState } from "react";
import "../styles/faq-item.css";

export default function FaqItem({ question, answer, isFirst }) {
  const [isOpen, setIsOpen] = useState(isFirst);

  function handleQuestionClick() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-item__question"
        onClick={handleQuestionClick}
        aria-expanded={isOpen}
      >
        <span className="faq-item__question-text">{question}</span>
        <span className="faq-item__arrow" aria-hidden="true">
          ›
        </span>
      </button>
      {isOpen && <p className="faq-item__answer">{answer}</p>}
    </div>
  );
}
