// Header.jsx
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoImage from "../assets/images/secretary-oh.png";
import "../styles/header.css";

const SECTION_MENU_LIST = [
  { id: "characters", label: "추천 캐릭터" },
  { id: "steps", label: "사용 방법" },
  { id: "compare", label: "대답 비교" },
  { id: "guide", label: "agent.md란?" },
  { id: "faq", label: "자주 묻는 질문" },
];

const PAGE_MENU_LIST = [
  { path: "/", label: "홈" },
  { path: "/items", label: "캐릭터 목록" },
];

const SECTION_LINE = 200;

function findCurrentSectionId() {
  const page = document.documentElement;
  const isPageEnd =
    window.scrollY + window.innerHeight >= page.scrollHeight - 1;
  let currentSectionId = "";

  SECTION_MENU_LIST.forEach(({ id }) => {
    const section = document.getElementById(id);
    if (!section) return;

    const isPassed = section.getBoundingClientRect().top <= SECTION_LINE;
    if (isPassed || isPageEnd) currentSectionId = id;
  });

  return currentSectionId;
}

// 헤더 컴포넌트
export default function Header() {
  const [currentSectionId, setCurrentSectionId] = useState("");
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  useEffect(() => {
    function handleScroll() {
      setCurrentSectionId(findCurrentSectionId());
    }

    // 페이지를 옮기면 스크롤이 없어도 밑줄을 다시 계산
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <header className="header">
      <div className="header__inner page-width">
        <Link to="/" className="header__logo">
          <img
            className="pixel-image"
            src={logoImage}
            alt=""
            width="36"
            height="38"
          />
          <span>페르페르 스튜디오</span>
        </Link>

        {isHomePage && (
          <nav className="header__sections" aria-label="메인 구역 메뉴">
            {SECTION_MENU_LIST.map(({ id, label }) => (
              <Link
                key={id}
                to={`/#${id}`}
                className="header__section-link"
                aria-current={id === currentSectionId}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}

        {/* 메인은 Marketplace, 목록과 상세는 페이지 메뉴 */}
        {isHomePage ? (
          <div className="header__market">
            <button
              type="button"
              className="header__market-button"
              aria-haspopup="true"
            >
              Marketplace
              <span className="header__market-arrow" aria-hidden="true">
                ▾
              </span>
            </button>

            <div className="header__market-menu">
              <Link
                to="/items"
                className="header__market-item header__market-item--link"
              >
                <span>
                  <b>Persona</b>
                  <small className="header__market-description">
                    캐릭터 agent.md 고르기
                  </small>
                </span>
                <span aria-hidden="true">›</span>
              </Link>

              <div
                className="header__market-item header__market-item--soon"
                aria-disabled="true"
              >
                <span>
                  <b>Skills</b>
                  <small className="header__market-description">
                    스킬 프리셋 고르기
                  </small>
                </span>
                <span className="header__market-tag">Soon</span>
              </div>
            </div>
          </div>
        ) : (
          <nav className="header__sections" aria-label="페이지 메뉴">
            {PAGE_MENU_LIST.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className="header__section-link"
                aria-current={path === pathname}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
