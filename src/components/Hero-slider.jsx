// Hero-slider.jsx
import { useEffect, useState } from "react";
import HeroSlideAgents from "./Hero-slide-agents";
import HeroSlideIntro from "./Hero-slide-intro";
import HeroSlideDiff from "./Hero-slide-diff";
import "../styles/hero-slider.css";

const SLIDE_MS = 5000;

const SLIDE_LIST = [
  {
    id: "agents",
    label: "1번째 그림: 우리 에이전트가 달라졌어요",
    background: "night-day",
    Slide: HeroSlideAgents,
  },
  {
    id: "intro",
    label: "2번째 그림: 페르페르 스튜디오 소개",
    background: "meadow",
    Slide: HeroSlideIntro,
  },
  {
    id: "diff",
    label: "3번째 그림: 잘 키운 agent.md",
    background: "meadow",
    Slide: HeroSlideDiff,
  },
];

const PAUSE_ICON_PATH = "M2 1h3v10H2zM7 1h3v10H7z";
const PLAY_ICON_PATH = "M2 1l9 5-9 5z";

function getPreviousIndex(index) {
  return (index - 1 + SLIDE_LIST.length) % SLIDE_LIST.length;
}

function getNextIndex(index) {
  return (index + 1) % SLIDE_LIST.length;
}

function getSlidePosition(index, currentIndex) {
  if (index === currentIndex) return "center";
  if (index === getPreviousIndex(currentIndex)) return "left";
  return "right";
}

function canMoveAutomatically() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(canMoveAutomatically);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // 장이 바뀔 때마다 다시 실행되어, 직접 넘긴 뒤에도 5초를 새로 센다
  useEffect(() => {
    if (!isPlaying || isHovered || isFocused) return;

    const timer = setTimeout(() => {
      setCurrentIndex(getNextIndex(currentIndex));
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [currentIndex, isPlaying, isHovered, isFocused]);

  // 마우스로 누른 단추에도 초점이 남으므로, 키보드 초점일 때만 멈춘다
  function handleFocus(event) {
    setIsFocused(event.target.matches(":focus-visible"));
  }

  return (
    <section
      className="hero-slider"
      aria-label="첫 화면 슬라이드"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={handleFocus}
      onBlur={() => setIsFocused(false)}
    >
      {SLIDE_LIST.map(({ id, background, Slide }, index) => (
        <div
          key={id}
          className={`hero-slider__slide hero-slider__slide--${background} hero-slider__slide--${getSlidePosition(index, currentIndex)}`}
          inert={index !== currentIndex}
        >
          <Slide />
        </div>
      ))}

      <button
        type="button"
        className="hero-slider__arrow hero-slider__arrow--previous"
        onClick={() => setCurrentIndex(getPreviousIndex(currentIndex))}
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
        onClick={() => setCurrentIndex(getNextIndex(currentIndex))}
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

      <div
        className="hero-slider__controls"
        role="group"
        aria-label="그림 고르기"
      >
        <button
          type="button"
          className="hero-slider__control"
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "저절로 넘기기 멈추기" : "저절로 넘기기 켜기"}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={isPlaying ? PAUSE_ICON_PATH : PLAY_ICON_PATH} />
          </svg>
        </button>

        {SLIDE_LIST.map(({ id, label }, index) => (
          <button
            key={id}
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
    </section>
  );
}
