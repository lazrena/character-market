// 캐릭터 상세 페이지 공용 도구
// 캐릭터 데이터 원본: src/data/items.js

import { items } from "../data/items";

export const MAX_NICKNAME_LENGTH = 10;
export const NICKNAME_TOKEN = "{호칭}";
export const ROLE_SECTION = "역할";
export const TONE_SECTION = "말투";
export const EXAMPLE_SECTION = "예시";

export const findItem = (id) =>
  items.find((item) => String(item.id) === String(id));

// 화면과 복사가 같은 칸을 쓰도록 5칸과 예시를 한 목록으로 만든다
export const getItemSections = (item) => [
  ...item.sections,
  { name: EXAMPLE_SECTION, ko: item.example, en: item.exampleEn },
];

// "{호칭}" 자리에 실제 호칭을 넣는다
export const fillNickname = (text, callName) =>
  text.replaceAll(NICKNAME_TOKEN, () => callName);

// 받침 유무에 따라 조사를 고른다: withJosa("오비서", "이", "가") → "오비서가"
export const withJosa = (word, withBatchim, withoutBatchim) => {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasBatchim = code >= 0 && code <= 11171 && code % 28 !== 0;
  return word + (hasBatchim ? withBatchim : withoutBatchim);
};
