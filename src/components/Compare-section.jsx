// Compare-section.jsx
import { compareExample, compareText } from "../data/home";
import { findItem } from "../utils/item";
import "../styles/compare-section.css";

export default function CompareSection() {
  const { question, basicAnswer, characterId, characterAnswer, exampleNote } =
    compareExample;
  const character = findItem(characterId);

  return (
    <section id="compare" className="compare-section page-width">
      <h2 className="compare-section__title">{compareText.title}</h2>

      <div className="compare-section__panel">
        <div className="compare-section__question">
          <p className="compare-section__bubble">
            <b>나:</b> {question}
          </p>
        </div>

        <div className="compare-section__reply compare-section__reply--basic">
          <h3 className="compare-section__name">{compareText.basicName}</h3>
          <p className="compare-section__answer">{basicAnswer}</p>
        </div>

        <div className="compare-section__reply compare-section__reply--character">
          <h3 className="compare-section__name">
            <img
              className="pixel-image"
              src={character.imageUrl}
              alt=""
              width="72"
              height="76"
            />
            {character.name} agent.md를 넣은 AI
          </h3>
          <p className="compare-section__answer">{characterAnswer}</p>
        </div>
      </div>

      {exampleNote && <p className="compare-section__note">{exampleNote}</p>}
    </section>
  );
}
