// Home-page.jsx
import HeroSlider from "../components/Hero-slider.jsx";
import secretaryOhImage from "../assets/images/secretary-oh.png";
import { Link } from "react-router-dom";
import CharacterCard from "../components/Character-card.jsx";
import { items } from "../data/items.js";
import "../styles/home-page.css";
import Landscape from "../components/Landscape";
import TopButton from "../components/Top-button";
import FaqItem from "../components/Faq-item.jsx";
import teacherLeeImage from "../assets/images/teacher-lee.png";
import questionMarkImage from "../assets/images/question-mark.png";

const stepList = [
  {
    id: 1,
    title: "캐릭터 고르기",
    description: "일 하나씩 잘하는 캐릭터 7명 중에 골라요",
  },
  {
    id: 2,
    title: "agent.md 읽기",
    description: "칸을 누르면 캐릭터가 무슨 뜻인지 알려줘요",
  },
  {
    id: 3,
    title: "복사해서 붙여넣기",
    description: "AI 채팅창에 붙여넣으면 끝이에요",
  },
];

const compareExample = {
  question: "오늘 할 일이 너무 많아. 뭐부터 해?",
  basicAnswer:
    "할 일이 많을 때는 우선순위를 정하는 것이 중요합니다. 다음은 우선순위를 정하는 5가지 방법입니다. 1. 모든 할 일을 목록으로 작성합니다. 2. 긴급도와 중요도에 따라 분류합니다. 3. … (아래로 20줄 더)",
  characterAnswer:
    "오늘이나 내일 마감인 일부터 하시면 됩니다. 할 일을 모두 적어 주시면, 오늘 할 세 가지와 지금 시작할 하나를 골라 드리겠습니다.",
};

const guideRowList = [
  {
    id: 1,
    name: "역할",
    meaning: "넌 누구야",
    missing: "뭘 물어도 두루뭉술하게 답해요",
  },
  {
    id: 2,
    name: "말투",
    meaning: "어떻게 말해",
    missing: "누구에게나 똑같이 딱딱해요",
  },
  {
    id: 3,
    name: "할 일",
    meaning: "뭘 도와줘",
    missing: "시키기 전엔 가만히 있어요",
  },
  {
    id: 4,
    name: "규칙",
    meaning: "꼭 지켜",
    missing: "답이 끝도 없이 길어져요",
  },
  {
    id: 5,
    name: "금지",
    meaning: "이건 하지 마",
    missing: "안 했으면 하는 것까지 해요",
  },
];

const faqList = [
  {
    id: 1,
    question: "agent.md가 뭔가요?",
    answer:
      "AI에게 주는 설명서예요. 누구인지, 어떻게 말할지, 뭘 하고 뭘 하지 말지를 적어 둬요.",
  },
  {
    id: 2,
    question: "복사한 내용은 어디에 붙여넣나요?",
    answer:
      "AI 채팅창에 복사한 내용을 붙여넣고 전송하세요. 그다음 말을 걸어 달라졌는지 확인해 보세요.",
  },
  {
    id: 3,
    question: "가입하거나 돈을 내야 하나요?",
    answer: "아니요. 가입 없이 무료로 복사해 갈 수 있어요.",
  },
  {
    id: 4,
    question: "이름이나 말투는 바꿔도 되나요?",
    answer: "네. 붙여넣은 뒤 역할의 이름과 말투 줄을 직접 고치면 돼요.",
  },
];

const RECOMMENDED_COUNT = 3;

// 겹치지 않게 3명을 뽑는다
function pickRecommendedItems() {
  const pickedItems = [];

  while (pickedItems.length < RECOMMENDED_COUNT) {
    const randomIndex = Math.floor(Math.random() * items.length);
    const item = items[randomIndex];
    if (!pickedItems.includes(item)) pickedItems.push(item);
  }

  return pickedItems;
}

// 화면이 다시 그려질 때 추천이 바뀌지 않게 컴포넌트 함수 밖에서 한 번만 뽑는다
const recommendedItems = pickRecommendedItems();

export default function HomePage() {
  return (
    <main className="home-page">
      <section aria-label="첫 화면 슬라이드">
        <HeroSlider />
        <div className="home-page__start">
          <p className="home-page__start-text">가입 없이 · 무료 · 복사 한 번</p>
          <Link to="/items" className="primary-button">
            에이전트 고르러 가기 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section
        id="characters"
        className="home-page__section home-page__section--first page-width"
      >
        <div className="home-page__heading-row">
          <h2 className="home-page__heading">추천 캐릭터</h2>
          <Link to="/items" className="text-link">
            전체 보기 →
          </Link>
        </div>
        <div className="home-page__cards">
          {recommendedItems.map((item) => (
            <CharacterCard key={item.id} {...item} />
          ))}
        </div>
      </section>

      <section id="steps" className="home-page__section page-width">
        <h2 className="home-page__heading">세 단계로 내 AI에 적용하기</h2>
        <ol className="home-page__steps">
          {stepList.map(({ id, title, description }) => (
            <li key={id} className="home-page__step">
              <div className="home-page__step-picture" aria-hidden="true">
                {id === 1 &&
                  items
                    .slice(0, 4)
                    .map((item) => (
                      <img
                        key={item.id}
                        className="pixel-image"
                        src={item.imageUrl}
                        alt=""
                        width="64"
                        height="68"
                      />
                    ))}
                {id === 2 && (
                  <div className="home-page__step-file">
                    <b>agent.md</b>
                    <span>1. 역할</span>
                    <span>2. 말투</span>
                    <span>3. 할 일</span>
                  </div>
                )}
                {id === 3 && (
                  <>
                    <kbd>Ctrl</kbd>+<kbd>V</kbd>
                  </>
                )}
              </div>
              <div className="home-page__step-heading">
                <span className="home-page__step-number" aria-hidden="true">
                  {id}
                </span>
                <h3 className="home-page__step-title">{title}</h3>
              </div>
              <p className="home-page__muted">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="compare" className="home-page__section page-width">
        <h2 className="home-page__heading">같은 질문, 다른 대답</h2>
        <div className="home-page__compare">
          <div className="home-page__compare-question">
            <p className="home-page__compare-bubble">
              <b>나:</b> {compareExample.question}
            </p>
          </div>
          <div className="home-page__reply home-page__reply--basic">
            <h3 className="home-page__reply-name">기본 AI</h3>
            <p className="home-page__reply-text">
              {compareExample.basicAnswer}
            </p>
          </div>
          <div className="home-page__reply home-page__reply--character">
            <h3 className="home-page__reply-name">
              <img
                className="pixel-image"
                src={secretaryOhImage}
                alt=""
                width="72"
                height="76"
              />
              오비서 agent.md를 넣은 AI
            </h3>
            <p className="home-page__reply-text">
              "{compareExample.characterAnswer}"
            </p>
          </div>
        </div>
        <p className="home-page__compare-note">
          이해를 돕기 위해 쓴 예시 대답이에요.
        </p>
      </section>

      <section
        id="guide"
        className="home-page__section home-page__section--side page-width"
      >
        <div>
          <h2 className="home-page__heading">
            AI 설명서,
            <br />딱 5칸이면 끝
          </h2>
          <p className="home-page__guide-text">
            agent.md는 이 5칸으로 되어 있어요. 칸마다 뭐라고 적느냐에 따라 AI가
            달라져요.
          </p>
          <img
            className="home-page__guide-image pixel-image"
            src={teacherLeeImage}
            alt="학사모를 쓴 이선생"
            width="180"
            height="190"
          />
        </div>

        <table className="home-page__guide">
          <caption className="home-page__guide-file">agent.md</caption>
          <thead>
            <tr>
              <th scope="col">칸</th>
              <th scope="col">무슨 뜻이냐면</th>
              <th scope="col">빼먹으면</th>
            </tr>
          </thead>
          <tbody>
            {guideRowList.map(({ id, name, meaning, missing }) => (
              <tr key={id}>
                <th scope="row">
                  {id}. {name}
                </th>
                <td className="home-page__guide-meaning">{meaning}</td>
                <td className="home-page__muted">{missing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section
        id="faq"
        className="home-page__section home-page__section--side page-width"
      >
        <div>
          <h2 className="home-page__heading">자주 묻는 질문</h2>
          <img
            className="home-page__guide-image pixel-image"
            src={questionMarkImage}
            alt=""
            width="180"
            height="190"
          />
        </div>
        <div className="home-page__faq">
          {faqList.map(({ id, question, answer }) => (
            <FaqItem
              key={id}
              question={question}
              answer={answer}
              isFirst={id === 1}
            />
          ))}
        </div>
      </section>

      <section className="home-page__last">
        <h2 className="home-page__heading">어떤 친구가 필요하세요?</h2>
        <p className="home-page__last-text">
          가입 없이 무료로, 복사 한 번이면 끝나요
        </p>
        <Link to="/items" className="primary-button">
          캐릭터 7명 모두 보기 <span aria-hidden="true">→</span>
        </Link>
        <div className="home-page__last-cast" aria-hidden="true">
          {items.map((item) => (
            <img
              key={item.id}
              className="pixel-image"
              src={item.imageUrl}
              alt=""
              width="108"
              height="114"
            />
          ))}
        </div>
        <Landscape />
      </section>

      <TopButton />
    </main>
  );
}
