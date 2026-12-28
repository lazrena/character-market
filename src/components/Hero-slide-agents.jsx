// Hero-slide-agents.jsx
import { heroAgentList } from "../data/home";

function HeroAgent({ agent }) {
  const { position, label, line, imageUrl, imageAlt } = agent;

  return (
    <figure className={`hero-slider__agent hero-slider__agent--${position}`}>
      <figcaption className="hero-slider__balloon">
        <span className="hero-slider__balloon-label">{label}</span>
        <p className="hero-slider__balloon-line">{line}</p>
      </figcaption>
      <img
        className="hero-slider__agent-image pixel-image"
        src={imageUrl}
        alt={imageAlt}
        width="216"
        height="228"
      />
    </figure>
  );
}

// 1장: agent.md를 바꾸기 전과 바꾼 뒤
export default function HeroSlideAgents() {
  const [agentBefore, agentAfter] = heroAgentList;

  return (
    <>
      <h1 className="hero-slider__title">
        <span className="hero-slider__title-box">
          우리 에이전트가 달라졌어요
        </span>
      </h1>

      <HeroAgent agent={agentBefore} />

      <div className="hero-slider__question">
        <p className="hero-slider__question-text">나: 과제 언제까지야?</p>
        <svg
          className="hero-slider__question-arrow"
          width="96"
          height="60"
          viewBox="0 0 16 10"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <path
            className="hero-slider__question-arrow-line"
            d="M0 2h9V0h2v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1H9V8H0z"
          />
          <path
            className="hero-slider__question-arrow-fill"
            d="M1 3h9V1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1V7H1z"
          />
        </svg>
      </div>

      <HeroAgent agent={agentAfter} />
    </>
  );
}
