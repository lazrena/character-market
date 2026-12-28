// 캐릭터 상세 페이지 공용 도구
// 캐릭터 데이터 원본: src/data/items.js

import { items } from "../data/items";

export const COPIED_MS = 1500;
export const MAX_NICKNAME_LENGTH = 10;
export const DEFAULT_NICKNAME = "사용자님";
export const NICKNAME_TOKEN = "{호칭}";
// 복사한 글만 붙여넣어도 AI가 바로 적용하도록 맨 앞에 넣는 부탁 문장
export const COPY_REQUEST =
  '아래는 내가 쓸 agent.md(AI 설명서)야. 지금부터 이 내용을 너에게 적용하고, 이 대화가 끝날 때까지 지켜 줘. 네가 내 agent.md 파일을 고칠 수 있는 환경이면, 원래 있던 내용은 지우지 말고 이 내용을 추가해 줘. 요약이나 설명은 하지 말고, 나를 "{호칭}"(이)라고 부르며 짧게 인사한 다음 무엇을 도와줄지 물어봐 줘.';
export const TONE_SECTION = "말투";
export const EXAMPLE_SECTION = "예시";

// 칸 이름 옆에 붙는 짧은 설명 (모든 캐릭터 공통)
export const SECTION_SHORT = {
  역할: "넌 누구야",
  말투: "어떻게 말해",
  "할 일": "뭘 도와줘",
  규칙: "꼭 지켜",
  금지: "이건 하지 마",
  예시: "",
};

export const findItem = (id) => items.find((item) => item.id === Number(id));

// "{호칭}" 자리에 실제 호칭을 넣는다
export const fillNickname = (text, callName) =>
  text.replaceAll(NICKNAME_TOKEN, () => callName);

// 화면용: "- " → "• ", "### 제목" → 제목, **굵게** → 굵게
export const toDisplay = (text) =>
  text
    .replace(/^(\s*)- /gm, "$1• ")
    .replace(/^### /gm, "\n")
    .replace(/\*\*/g, "");

// 받침 유무에 따라 조사를 고른다: withJosa("오비서", "이", "가") → "오비서가"
export const withJosa = (word, withBatchim, withoutBatchim) => {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasBatchim = code >= 0 && code <= 11171 && code % 28 !== 0;
  return word + (hasBatchim ? withBatchim : withoutBatchim);
};

// 복사용 agent.md: 모든 칸 + 예시, 호칭 반영
export const buildMarkdown = (item, callName) => {
  const body = item.sections
    .map((s) => "## " + s.name + "\n" + s.ko)
    .join("\n\n");
  const md =
    "# " +
    item.name +
    "\n\n" +
    body +
    "\n\n## " +
    EXAMPLE_SECTION +
    "\n" +
    item.example;
  return fillNickname(md, callName);
};

// 부탁 문장의 "{호칭}"(이)라고를 실제 호칭과 조사로 바꾼다
const fillCopyRequest = (callName) => {
  // 영어나 숫자는 받침을 알 수 없어서 "(이)라고"를 그대로 둔다
  const endsWithHangul = /[가-힣]$/.test(callName);
  if (!endsWithHangul) return fillNickname(COPY_REQUEST, callName);

  const calledName = withJosa(callName, '"이라고', '"라고');
  return COPY_REQUEST.replace(
    NICKNAME_TOKEN + '"(이)라고',
    // 호칭에 "$"가 있어도 그대로 들어가도록 함수로 넘긴다
    () => calledName,
  );
};

// 이미 만든 agent.md 앞에 부탁 문장을 붙인다
export const addCopyRequest = (markdown, callName) =>
  fillCopyRequest(callName) + "\n\n---\n\n" + markdown;

// 복사 버튼이 실제로 복사하는 글
export const buildCopyText = (item, callName) =>
  addCopyRequest(buildMarkdown(item, callName), callName);
