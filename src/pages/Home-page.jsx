// Home-page.jsx
import "../styles/home-page.css";
import Landscape from "../components/Landscape";
import TopButton from "../components/Top-button";

const SECTION_LIST = [
  { id: "characters", label: "추천 캐릭터" },
  { id: "steps", label: "사용 방법" },
  { id: "compare", label: "대답 비교" },
  { id: "guide", label: "agent.md란?" },
  { id: "faq", label: "자주 묻는 질문" },
];

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="home-page__first page-width">
        <h1>메인 첫 화면</h1>
      </section>

      {SECTION_LIST.map(({ id, label }) => (
        <section key={id} id={id} className="home-page__section page-width">
          <h2>{label}</h2>
        </section>
      ))}

      <Landscape />
      <TopButton />
    </main>
  );
}
