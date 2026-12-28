// Steps-section.jsx
import { stepList, stepsText } from "../data/home";
import "../styles/steps-section.css";

export default function StepsSection() {
  return (
    <section id="steps" className="steps-section page-width">
      <h2 className="steps-section__title">{stepsText.title}</h2>
      <p className="steps-section__introduction">{stepsText.introduction}</p>

      <ol className="steps-section__list">
        {stepList.map(({ id, title, description }) => (
          <li key={id} className="steps-section__item">
            <span className="steps-section__number" aria-hidden="true">
              {id}
            </span>
            <h3 className="steps-section__name">{title}</h3>
            <p className="steps-section__description">{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
