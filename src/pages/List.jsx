// List.jsx: 캐릭터 목록 화면 (/items)
import { Link } from "react-router-dom";
import CharacterCard from "../components/character-card.jsx";
import Landscape from "../components/Landscape.jsx";
import { items } from "../data/items.js";
import "../styles/list.css";

// 제목 옆에 서 있는 캐릭터 3명 (시안과 같은 순서)
const teamList = [1, 4, 7].map((id) => items.find((item) => item.id === id));

export default function List() {
  return (
    <main className="list">
      <header className="list__head">
        <div className="list__head-inner page-width">
          <nav className="list__path" aria-label="현재 위치">
            <Link to="/">홈</Link>
            <span aria-hidden="true">›</span>
            <b>캐릭터 목록</b>
          </nav>
          <h1 className="list__title">캐릭터 고르기</h1>
          <p className="list__lead">
            일 하나씩 잘하는 캐릭터 {items.length}명. 마음에 드는 친구를 눌러
            보세요.
          </p>

          {/* 꾸미기 그림이라 화면 읽기 프로그램은 건너뛴다 */}
          <div className="list__team" aria-hidden="true">
            {teamList.map(({ id, imageUrl }) => (
              <img
                key={id}
                className="list__team-image pixel-image"
                src={imageUrl}
                alt=""
              />
            ))}
          </div>
        </div>
      </header>

      <div className="list__grid page-width">
        {items.map((item) => (
          <CharacterCard key={item.id} {...item} />
        ))}

        {/* 준비 중 카드: 눌러도 아무 반응이 없어야 해서 Link 없이 div */}
        <div className="list__soon">
          {/* 도트 주사위 */}
          <svg
            width="72"
            height="72"
            viewBox="0 0 12 12"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <path d="M1 0h10v1h1v10h-1v1H1v-1H0V1h1z" />
            <path className="list__soon-face" d="M1 1h10v10H1z" />
            <path d="M2 2h2v2H2zM8 2h2v2H8zM5 5h2v2H5zM2 8h2v2H2zM8 8h2v2H8z" />
          </svg>
          <b className="list__soon-title">내 페르 만들기</b>
          <p className="list__soon-text">
            굴리거나 직접 적어서 나만의 agent.md 만들기
          </p>
          <span className="list__soon-tag">Coming Soon</span>
        </div>
      </div>

      <Landscape />
    </main>
  );
}
