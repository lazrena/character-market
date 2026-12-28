// Hero-slide-intro.jsx
import { items } from "../data/items";

// 2장: 플랫폼 소개와 캐릭터 7명
export default function HeroSlideIntro() {
  return (
    <>
      <div className="hero-slider__intro">
        <p className="hero-slider__intro-name">페르페르 스튜디오</p>
        <h2 className="hero-slider__intro-title">
          잘 만든 agent.md와 Skills만 <br />
          골랐습니다
        </h2>
        <p className="hero-slider__intro-text">
          하나하나 읽어 보고 엄선한 것만 소개하는 큐레이션 마켓이에요.
        </p>
      </div>

      {/* 이름과 설명은 추천 캐릭터 구역에서 읽어 주므로 여기서는 장식으로 둔다 */}
      <div className="hero-slider__cast" aria-hidden="true">
        {items.map(({ id, imageUrl }) => (
          <img
            key={id}
            className="hero-slider__cast-image pixel-image"
            src={imageUrl}
            alt=""
            width="126"
            height="133"
          />
        ))}
      </div>
    </>
  );
}
