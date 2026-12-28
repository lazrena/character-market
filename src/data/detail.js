// 상세 화면에 쓰는 글
// 캐릭터 데이터는 items.js에, 말풍선 글은 voices.js에 있습니다.

export const detailText = {
  missing: "캐릭터를 찾을 수 없습니다",
  missingButton: "캐릭터 목록으로",
  back: "뒤로 가기",
  list: "캐릭터 목록",
  next: "다음 칸 설명 듣기",
  restart: "처음부터 다시 듣기",
  lastStep: "마지막 · 복사",
  nicknameLabel: "나를 뭐라고 부를까요?",
  nicknameCardsLabel: "호칭 바로 고르기",
  legend:
    "노란색은 방금 바뀐 곳, 밑줄은 먼저 바꾼 곳이에요. 보이는 그대로 복사돼요",
  copied: "복사됨 ✓",
  copyAgain: "다시 복사하기",
  copyReady: "부탁 문장도 함께 복사돼요. AI 채팅창에 붙여넣기만 하세요",
};

export const copyDialogText = {
  title: "직접 복사해 주세요",
  guide:
    "글이 모두 선택돼 있어요. Ctrl+C(맥은 ⌘+C)를 누르거나, 글을 길게 눌러 복사하세요.",
  contentLabel: "agent.md 전체 글",
  close: "닫기",
};

export const agentFileText = {
  fileName: "agent.md",
  tabsLabel: "agent.md 칸으로 이동",
  languageLabel: "agent.md 언어",
  contentLabel: "agent.md 파일 내용",
  edit: "직접 고치기",
  roll: "주사위 굴리기",
  undo: "원래대로",
  save: "저장",
  cancel: "취소",
};

// 주사위에 마우스를 올리면 나오는 안내. 칸 이름으로 찾습니다.
export const rollTips = {
  역할: "이름을 고르기 힘들면\n랜덤으로 골라보세요!",
  말투: "말투를 고르기 힘들면\n랜덤으로 골라보세요!",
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
