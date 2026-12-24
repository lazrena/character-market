// 캐릭터 상세 페이지 공용 도구
// 캐릭터 데이터 원본: src/data/items.js

import { items } from "../data/items";

export const COPIED_MS = 1500;
export const MAX_NICKNAME_LENGTH = 10;
export const DEFAULT_NICKNAME = "사용자님";
export const NICKNAME_TOKEN = "{호칭}";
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

// guide 문장을 첫 문장과 나머지로 나눈다
export const splitGuide = (guide) => {
  const match = guide.match(/^(.+?[.!?])\s+(.*)$/s);
  return match ? [match[1], match[2]] : [guide, ""];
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
