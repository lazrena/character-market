// 연필(직접 고치기)과 주사위로 바꾼 내용을 다루는 함수
// 원래 글(items.js)은 그대로 두고, 바꾼 것만 edit에 따로 모아 둡니다.

import {
  FIRST_NAMES,
  LAST_NAMES,
  NAME_GRADES,
  PERSONALITIES,
  TONES,
} from "../data/per-words";
import {
  NICKNAME_TOKEN,
  ROLE_SECTION,
  TONE_SECTION,
  fillNickname,
  getItemSections,
  withJosa,
} from "./item";

export const emptyEdit = {
  savedTextMap: {}, // 연필로 고친 글. "언어:칸 이름"으로 찾는다
  rolledName: "",
  rolledTone: null,
};

// 주사위로 바뀐 글자를 감싸는 표시. 키보드로 칠 수 없는 글자라 내용과 섞이지 않는다
export const ROLLED_START = "\uE000";
export const ROLLED_END = "\uE001";

const RATE_TOTAL = 100;

const toKey = (language, name) => `${language}:${name}`;
const markRolled = (text) => ROLLED_START + text + ROLLED_END;
const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];
const toNamePhrase = (name) => withJosa(name, "이라는", "라는");

const withoutKey = (map, key) =>
  Object.fromEntries(Object.entries(map).filter(([name]) => name !== key));

export const removeRolledMarks = (text) =>
  text.replaceAll(ROLLED_START, "").replaceAll(ROLLED_END, "");

// 주사위는 역할(이름)과 말투에만 있다. 낱말은 한국어만 있다
export const canRollSection = (name, language) =>
  language === "ko" && (name === ROLE_SECTION || name === TONE_SECTION);

export function isSectionChanged(edit, name, language) {
  if (edit.savedTextMap[toKey(language, name)] !== undefined) return true;
  if (language !== "ko") return false;
  if (name === ROLE_SECTION) return edit.rolledName !== "";
  return name === TONE_SECTION && edit.rolledTone !== null;
}

const buildRolledTone = ({ personality, tone }) =>
  [
    `- 사용자 호칭: "${NICKNAME_TOKEN}"`,
    `- ${markRolled(`성격: ${personality.label} 성격. ${personality.line}`)}`,
    `- ${markRolled(`말투: ${tone.label}. ${tone.line}`)}`,
    // 예시 칸은 원래 말투 그대로라서 어느 쪽을 따를지 정해 준다
    "- 예시와 말투가 다르면 이 칸의 말투를 따릅니다.",
    "- 조심해야 하는 이야기에서는 장난을 빼고 또렷하게 말합니다.",
    "- 사용자가 쓰는 언어로 답합니다.",
  ].join("\n");

// 한 칸의 글: 연필로 고친 글(없으면 원래 글)에 주사위 결과를 얹는다
export function getSectionText(item, edit, name, language) {
  const section = getItemSections(item).find((one) => one.name === name);
  const text = edit.savedTextMap[toKey(language, name)] ?? section[language];
  if (language !== "ko") return text;

  const { rolledName, rolledTone } = edit;
  if (name === TONE_SECTION && rolledTone) return buildRolledTone(rolledTone);
  if (name === ROLE_SECTION && rolledName) {
    const phrase = toNamePhrase(rolledName);
    return text.replace(
      toNamePhrase(item.name),
      () => markRolled(rolledName) + phrase.slice(rolledName.length),
    );
  }
  return text;
}

// 고치기 칸에 넣을 글: 표시를 지우고 호칭을 채운다
export const buildDraft = (item, edit, { name, language, callName }) =>
  fillNickname(
    removeRolledMarks(getSectionText(item, edit, name, language)),
    callName,
  );

// 한 칸을 원래 글로 되돌린다
export function clearSection(edit, name, language) {
  const savedTextMap = withoutKey(edit.savedTextMap, toKey(language, name));
  if (language !== "ko") return { ...edit, savedTextMap };

  return {
    ...edit,
    savedTextMap,
    rolledName: name === ROLE_SECTION ? "" : edit.rolledName,
    rolledTone: name === TONE_SECTION ? null : edit.rolledTone,
  };
}

// 연필로 고친 글을 저장한다. 비워 두고 저장하면 원래 글로 돌아간다
export function saveDraft(item, edit, { name, language, callName, draft }) {
  if (draft === buildDraft(item, edit, { name, language, callName })) {
    return edit;
  }
  if (!draft.trim()) return clearSection(edit, name, language);

  // 따옴표 안의 호칭은 자리로 되돌려야 나중에 호칭을 바꿔도 따라 바뀐다
  let text = draft.replaceAll(`"${callName}"`, `"${NICKNAME_TOKEN}"`);
  const key = toKey(language, name);
  if (language !== "ko") {
    return { ...edit, savedTextMap: { ...edit.savedTextMap, [key]: text } };
  }

  // 주사위 이름도 원래 이름으로 되돌려 두어야 다시 굴릴 수 있다
  if (edit.rolledName && name === ROLE_SECTION) {
    text = text.replace(toNamePhrase(edit.rolledName), () =>
      toNamePhrase(item.name),
    );
  }
  return {
    ...edit,
    savedTextMap: { ...edit.savedTextMap, [key]: text },
    rolledTone: name === TONE_SECTION ? null : edit.rolledTone,
  };
}

// 등급을 확률대로 뽑고 그 등급의 이름을 고른다
function rollName() {
  let left = Math.random() * RATE_TOTAL;
  const grade =
    NAME_GRADES.find(({ rate }) => {
      left -= rate;
      return left < 0;
    }) ?? NAME_GRADES.at(-1);
  return pickRandom(LAST_NAMES) + pickRandom(FIRST_NAMES[grade.id]);
}

// 주사위: 역할은 이름을, 말투는 성격과 말투를 무작위로 바꾼다
export function rollSection(item, edit, name) {
  const key = toKey("ko", name);

  if (name === TONE_SECTION) {
    return {
      ...edit,
      rolledTone: {
        personality: pickRandom(PERSONALITIES),
        tone: pickRandom(TONES),
      },
      savedTextMap: withoutKey(edit.savedTextMap, key),
    };
  }

  // 직접 고친 글에 이름 자리가 없으면 원래 글로 돌아가서 이름을 넣는다
  const hasNamePlace = edit.savedTextMap[key]?.includes(
    toNamePhrase(item.name),
  );
  return {
    ...edit,
    rolledName: rollName(),
    savedTextMap: hasNamePlace
      ? edit.savedTextMap
      : withoutKey(edit.savedTextMap, key),
  };
}
