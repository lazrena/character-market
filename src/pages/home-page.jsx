// home-page.jsx
import "./home-page.css";

const SECTION_LIST = [
  { id: "characters", label: "추천 캐릭터" },
  { id: "steps", label: "사용 방법" },
  { id: "compare", label: "대답 비교" },
  { id: "guide", label: "agent.md란?" },
  { id: "faq", label: "자주 묻는 질문" },
];

export default function HomePage() {
  return (
    <main className="home-page page-width">
      <section className="home-page__first">
        <h1>메인 첫 화면</h1>
      </section>

      {SECTION_LIST.map(({ id, label }) => (
        <section key={id} id={id} className="home-page__section">
          <h2>{label}</h2>
        </section>
      ))}
    </main>
  );
}
