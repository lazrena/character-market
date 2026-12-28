// 메인 화면 구역에 쓰는 글과 목록
// 캐릭터 데이터는 items.js에 있습니다.
import agentAfterImage from "../assets/images/agent-after.png";
import agentBeforeImage from "../assets/images/agent-before.png";

/* 슬라이드 1장의 두 에이전트 (Hero-slide-agents.jsx) */
export const heroAgentList = [
  {
    position: "before",
    label: "agent.md 바꾸기 전",
    line: "엄마, 그걸 왜 나한테 묻누?\n어쩔티비~ 저쩔냉장고~",
    imageUrl: agentBeforeImage,
    imageAlt: "눈이 빙글빙글 도는 정신없는 에이전트",
  },
  {
    position: "after",
    label: "agent.md 바꾼 뒤",
    line: "대장, 금요일 자정까지예요.\n오늘은 목차부터 잡아 둘까요?",
    imageUrl: agentAfterImage,
    imageAlt: "안경과 넥타이를 한 똑똑한 에이전트",
  },
];

/* 세 단계 (Steps-section.jsx) */
export const stepsText = {
  title: "세 단계로 내 AI에 적용하기",
  introduction:
    "내 AI의 성격과 일하는 방식을 바꿔 주는 설명서, agent.md를 골라서 복사해 가는 곳이에요.",
};

export const stepList = [
  {
    id: 1,
    title: "캐릭터 고르기",
    description: "일 하나씩 잘하는 캐릭터 7명 중에 골라요",
  },
  {
    id: 2,
    title: "agent.md 읽기",
    description: "칸을 누르면 캐릭터가 무슨 뜻인지 알려 줘요",
  },
  {
    id: 3,
    title: "복사해서 붙여넣기",
    description: "내 AI의 채팅창에 붙여넣으면 끝이에요",
  },
];

/* 대답 비교 (Compare-section.jsx) */
export const compareText = {
  title: "같은 질문, 다른 대답",
  basicName: "기본 AI",
};

// TODO: 두 대답은 예시입니다. 실제 AI에 넣어 받은 대답으로 바꾸고, exampleNote 줄은 지웁니다.
export const compareExample = {
  question: "오늘 할 일이 너무 많아. 뭐부터 해?",
  basicAnswer:
    "할 일이 많을 때는 우선순위를 정하는 것이 중요합니다. 다음은 우선순위를 정하는 5가지 방법입니다. 1. 모든 할 일을 목록으로 작성합니다. 2. 긴급도와 중요도에 따라 분류합니다. 3. … (아래로 20줄 더)",
  characterId: 5,
  characterAnswer:
    "오늘이나 내일 마감인 일부터 하시면 됩니다. 할 일을 모두 적어 주시면, 오늘 할 세 가지와 지금 시작할 하나를 골라 드리겠습니다.",
  exampleNote: "이해를 돕기 위해 쓴 예시 대답이에요.",
};

/* agent.md 5칸 (Guide-section.jsx) */
export const guideText = {
  title: "AI 설명서,\n딱 5칸이면 끝",
  description:
    "agent.md는 이 5칸으로 되어 있어요. 칸마다 뭐라고 적느냐에 따라 AI가 달라져요.",
  tableTitle: "agent.md",
  columnNames: ["칸", "무슨 뜻이냐면", "빼먹으면"],
};

// "무슨 뜻이냐면"은 상세 화면과 같은 글이라 utils/item.js의 SECTION_SHORT를 씁니다.
export const guideList = [
  { id: 1, name: "역할", whenMissing: "뭘 물어도 두루뭉술하게 답해요" },
  { id: 2, name: "말투", whenMissing: "누구에게나 똑같이 딱딱해요" },
  { id: 3, name: "할 일", whenMissing: "시키기 전엔 가만히 있어요" },
  { id: 4, name: "규칙", whenMissing: "답이 끝도 없이 길어져요" },
  { id: 5, name: "금지", whenMissing: "안 했으면 하는 것까지 해요" },
];

/* 자주 묻는 질문 (Faq-section.jsx) */
export const faqText = {
  title: "자주 묻는 질문",
};

export const faqList = [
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
      "내 AI의 채팅창에 붙여넣어요. 그다음 말을 걸어 달라졌는지 확인해 보세요.",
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
