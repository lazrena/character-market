import { useEffect, useState } from "react";
import HeroSlideAgents from "./Hero-slide-agents.jsx";
import HeroSlideDiff from "./Hero-slide-diff.jsx";
import HeroSlideIntro from "./Hero-slide-intro.jsx";
import "../styles/hero-slider.css";

const SLIDE_LABELS = [
  "1번째 그림: 우리 에이전트가 달라졌어요",
  "2번째 그림: 페르페르 스튜디오 소개",
  "3번째 그림: 잘 키운 agent.md",
];
const LAST_INDEX = SLIDE_LABELS.length - 1;
const SLIDE_INTERVAL_MS = 4000;

// 컴퓨터에서 "움직임 줄이기"를 켠 사람에게는 저절로 넘기지 않는다
const isMotionReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAuto, setIsAuto] = useState(!isMotionReduced);
  const [isHovered, setIsHovered] = useState(false);

  // 마지막 장 다음은 첫 장, 첫 장 이전은 마지막 장이다
  const nextIndex = currentIndex === LAST_INDEX ? 0 : currentIndex + 1;
  const previousIndex = currentIndex === 0 ? LAST_INDEX : currentIndex - 1;

  // 장이 바뀔 때마다 5초를 새로 센다
  useEffect(() => {
    if (!isAuto || isHovered) return;

    const timer = setTimeout(
      () => setCurrentIndex(nextIndex),
      SLIDE_INTERVAL_MS,
    );
    return () => clearTimeout(timer);
  }, [nextIndex, isAuto, isHovered]);

  function getSlideClassName(index) {
    if (index === currentIndex) return "hero-slider__slide";
    if (index === nextIndex)
      return "hero-slider__slide hero-slider__slide--right";
    return "hero-slider__slide hero-slider__slide--left";
  }

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        className="hero-slider__arrow hero-slider__arrow--previous"
        onClick={() => setCurrentIndex(previousIndex)}
        aria-label="이전 그림"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden="true"
        >
          <path d="M13 3 L6 10 L13 17" />
        </svg>
      </button>
      <button
        type="button"
        className="hero-slider__arrow hero-slider__arrow--next"
        onClick={() => setCurrentIndex(nextIndex)}
        aria-label="다음 그림"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden="true"
        >
          <path d="M7 3 L14 10 L7 17" />
        </svg>
      </button>

      <div className={`${getSlideClassName(0)} hero-slider__slide--night-day`}>
        <HeroSlideAgents />
      </div>
      <div className={getSlideClassName(1)}>
        <HeroSlideIntro />
      </div>
      <div className={getSlideClassName(2)}>
        <HeroSlideDiff />
      </div>

      <div
        className="hero-slider__controls"
        role="group"
        aria-label="그림 고르기"
      >
        <button
          type="button"
          className="hero-slider__control"
          onClick={() => setIsAuto(!isAuto)}
          aria-label={isAuto ? "저절로 넘기기 멈추기" : "저절로 넘기기 켜기"}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={isAuto ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1l9 5-9 5z"} />
          </svg>
        </button>
        {SLIDE_LABELS.map((label, index) => (
          <button
            key={label}
            type="button"
            className="hero-slider__control"
            onClick={() => setCurrentIndex(index)}
            aria-label={label}
            aria-current={index === currentIndex}
          >
            <span className="hero-slider__dot" />
          </button>
        ))}
      </div>
    </div>
  );
}
