// 캐릭터 상세 페이지 공용 도구
// 캐릭터 데이터 원본: src/data/items.js

import { exampleGuide } from "../data/detail";
import { items } from "../data/items";

export const COPIED_MS = 1500;
export const MAX_NICKNAME_LENGTH = 10;
export const DEFAULT_NICKNAME = "사용자님";
const NICKNAME_TOKEN = "{호칭}";
// 복사한 글만 붙여넣어도 AI가 바로 적용하도록 맨 앞에 넣는 부탁 문장
export const COPY_REQUEST =
  '아래는 내가 쓸 agent.md(AI 설명서)야. 지금부터 이 내용을 너에게 적용하고, 이 대화가 끝날 때까지 지켜 줘. 네가 내 agent.md 파일을 고칠 수 있는 환경이면, 원래 있던 내용은 지우지 말고 이 내용을 추가해 줘. 요약이나 설명은 하지 말고, 나를 "{호칭}"(이)라고 부르며 짧게 인사한 다음 무엇을 도와줄지 물어봐 줘.';
export const TONE_SECTION = "말투";
const EXAMPLE_SECTION = "예시";

// 영어로 볼 때의 칸 이름 (모든 캐릭터 공통)
const SECTION_NAME_EN = {
  역할: "Role",
  말투: "Tone",
  "할 일": "Tasks",
  규칙: "Rules",
  금지: "Don'ts",
  예시: "Example",
};

export const findItem = (id) => items.find((item) => item.id === Number(id));

// "{호칭}" 자리에 실제 호칭을 넣는다
export const fillNickname = (text, callName) =>
  text.replaceAll(NICKNAME_TOKEN, () => callName);

// 받침 유무에 따라 조사를 고른다: withJosa("오비서", "이", "가") → "오비서가"
export const withJosa = (word, withBatchim, withoutBatchim) => {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasBatchim = code >= 0 && code <= 11171 && code % 28 !== 0;
  return word + (hasBatchim ? withBatchim : withoutBatchim);
};

// 화면과 복사가 같은 글을 쓰도록 5칸과 예시를 한 목록으로 만든다
export const buildSectionList = (item, callName, language) => {
  const example = {
    name: EXAMPLE_SECTION,
    ko: item.example,
    en: item.exampleEn,
    ...exampleGuide,
  };

  return [...item.sections, example].map((section) => ({
    name: section.name,
    title: language === "en" ? SECTION_NAME_EN[section.name] : section.name,
    guide: section.guide,
    subGuide: section.subGuide,
    lineList: section[language].split("\n").map((line, index) => ({
      number: index + 1,
      text: fillNickname(line, callName),
      hasNickname: line.includes(NICKNAME_TOKEN),
    })),
  }));
};

// 복사용 agent.md: 모든 칸 + 예시, 호칭 반영
export const buildMarkdown = (item, callName, language) => {
  const title = language === "en" ? item.nameEn : item.name;
  const sectionTextList = buildSectionList(item, callName, language).map(
    (section) =>
      [`## ${section.title}`, ...section.lineList.map(({ text }) => text)].join(
        "\n",
      ),
  );
  return [`# ${title}`, ...sectionTextList].join("\n\n");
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
export const buildCopyText = (item, callName, language) =>
  addCopyRequest(buildMarkdown(item, callName, language), callName);
