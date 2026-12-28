// 상세 화면에 쓰는 글
// 캐릭터 데이터는 items.js에 있습니다.

export const detailText = {
  missing: "캐릭터를 찾을 수 없습니다",
  missingButton: "캐릭터 목록으로",
  back: "뒤로 가기",
  list: "캐릭터 목록",
  nicknameLabel: "나를 뭐라고 부를까요?",
  nicknamePlaceholder: "예: 대장",
  nicknameLegend: "내 호칭이 들어간 곳이에요",
  copied: "복사됨 ✓",
  copyReady: "부탁 문장도 함께 복사돼요. AI 채팅창에 붙여넣기만 하세요",
  copyDone: "이제 내 AI 채팅창에 붙여넣어 보세요",
  copyFailed: "복사하지 못했어요. 다시 눌러 주세요",
};

export const agentFileText = {
  fileName: "agent.md",
  tabsLabel: "agent.md 칸으로 이동",
  languageLabel: "agent.md 언어",
  contentLabel: "agent.md 파일 내용",
};

export const languageList = [
  {
    code: "ko",
    label: "한",
    description: "한국어로 보기",
    copyLabel: "agent.md 복사하기",
  },
  {
    code: "en",
    label: "EN",
    description: "영어로 보기",
    copyLabel: "영어 agent.md 복사하기",
  },
];

// 예시 칸은 items.js에 말풍선 글이 없어서 여기에 둡니다.
export const exampleGuide = {
  guide: "이렇게 대답해 드려요.",
  subGuide: "예시를 적어 두면 AI가 따라 하기 쉬워요.",
};
