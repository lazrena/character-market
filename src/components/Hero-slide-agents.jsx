// Hero-slide-agents.jsx
import agentBeforeImage from "../assets/images/agent-before.png";
import agentAfterImage from "../assets/images/agent-after.png";

const AGENT_BEFORE = {
  label: "agent.md 바꾸기 전",
  line: "엄마, 그걸 왜 나한테 묻누?\n어쩔티비~ 저쩔냉장고~",
  imageUrl: agentBeforeImage,
  imageAlt: "눈이 빙글빙글 도는 정신없는 에이전트",
};

const AGENT_AFTER = {
  label: "agent.md 바꾼 뒤",
  line: "대장, 금요일 자정까지예요.\n오늘은 목차부터 잡아 둘까요?",
  imageUrl: agentAfterImage,
  imageAlt: "안경과 넥타이를 한 똑똑한 에이전트",
};

function renderAgent({ label, line, imageUrl, imageAlt }, position) {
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
  return (
    <>
      <h1 className="hero-slider__title">
        <span className="hero-slider__title-box">
          우리 에이전트가 달라졌어요
        </span>
      </h1>

      {renderAgent(AGENT_BEFORE, "before")}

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

      {renderAgent(AGENT_AFTER, "after")}
    </>
  );
}
