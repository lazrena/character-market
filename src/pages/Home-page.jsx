// Home-page.jsx
import { Link } from "react-router-dom";
import CompareSection from "../components/Compare-section.jsx";
import FaqSection from "../components/Faq-section.jsx";
import GuideSection from "../components/Guide-section.jsx";
import HeroSlider from "../components/Hero-slider.jsx";
import Landscape from "../components/Landscape.jsx";
import RecommendSection from "../components/Recommend-section.jsx";
import StepsSection from "../components/Steps-section.jsx";
import TopButton from "../components/Top-button.jsx";
import "../styles/home-page.css";

// 메인 페이지 (구역 순서는 Header의 메뉴 순서와 같게 유지)
export default function HomePage() {
  return (
    <main className="home-page">
      <HeroSlider />

      <div className="home-page__start">
        <p className="home-page__start-text">가입 없이 · 무료 · 복사 한 번</p>
        <Link to="/items" className="primary-button">
          에이전트 고르러 가기 →
        </Link>
      </div>

      <StepsSection />
      <RecommendSection />
      <CompareSection />
      <GuideSection />
      <FaqSection />

      <Landscape />
      <TopButton />
    </main>
  );
}
