// Faq-section.jsx
import { faqList, faqText } from "../data/home";
import FaqItem from "./Faq-item";
import "../styles/faq-section.css";

export default function FaqSection() {
  return (
    <section id="faq" className="faq-section page-width">
      <h2 className="faq-section__title">{faqText.title}</h2>

      <div className="faq-section__list">
        {faqList.map(({ id, question, answer }, index) => (
          <FaqItem
            key={id}
            question={question}
            answer={answer}
            isFirst={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
