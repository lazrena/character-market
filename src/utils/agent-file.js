// 화면에 보여 줄 agent.md와 복사할 글을 만드는 함수

import {
  ROLLED_START,
  canRollSection,
  getSectionText,
  isSectionChanged,
  removeRolledMarks,
} from "./agent-edit";
import {
  NICKNAME_TOKEN,
  fillNickname,
  getItemSections,
  withJosa,
} from "./item";

// 복사한 글만 붙여넣어도 AI가 바로 적용하도록 맨 앞에 넣는 부탁 문장
const COPY_REQUEST =
  '아래는 내가 쓸 agent.md(AI 설명서)야. 지금부터 이 내용을 너에게 적용하고, 이 대화가 끝날 때까지 지켜 줘. 네가 내 agent.md 파일을 고칠 수 있는 환경이면, 원래 있던 내용은 지우지 말고 이 내용을 추가해 줘. 요약이나 설명은 하지 말고, 나를 "{호칭}"(이)라고 부르며 짧게 인사한 다음 무엇을 도와줄지 물어봐 줘.';

// 영어로 볼 때의 칸 이름 (모든 캐릭터 공통)
const SECTION_NAME_EN = {
  역할: "Role",
  말투: "Tone",
  "할 일": "Tasks",
  규칙: "Rules",
  금지: "Don'ts",
  예시: "Example",
};

// 호칭 자리나 주사위로 바뀐 글자에서 줄을 나눈다 (표시 글자는 agent-edit.js에 있다)
const HIGHLIGHT_PATTERN = /(\uE000[^\uE001]*\uE001|\{호칭\})/;

// 한 줄을 강조할 곳과 아닌 곳으로 나눈다. start는 줄 안에서의 시작 자리다
function buildSegmentList(line, callName) {
  let start = 0;
  return line
    .split(HIGHLIGHT_PATTERN)
    .map((part) => {
      const segment = { start, type: "plain", text: part };
      start += part.length;
      if (part === NICKNAME_TOKEN) {
        return { ...segment, type: "nickname", text: callName };
      }
      if (part.startsWith(ROLLED_START)) {
        return { ...segment, type: "rolled", text: removeRolledMarks(part) };
      }
      return segment;
    })
    .filter(({ text }) => text);
}

const buildLineList = (text, callName) =>
  text.split("\n").map((line, index) => ({
    number: index + 1,
    segmentList: buildSegmentList(line, callName),
  }));

// plainText는 복사할 글, lineList는 화면에 보여 줄 글이다. 둘 다 같은 글에서 만든다
export const buildSectionList = (item, edit, callName, language) =>
  getItemSections(item).map(({ name }) => {
    const text = getSectionText(item, edit, name, language);
    return {
      name,
      title: language === "en" ? SECTION_NAME_EN[name] : name,
      canRoll: canRollSection(name, language),
      isChanged: isSectionChanged(edit, name, language),
      plainText: fillNickname(removeRolledMarks(text), callName),
      lineList: buildLineList(text, callName),
    };
  });

// 복사용 agent.md. 비어 있는 칸은 뺀다
export const buildMarkdown = (title, sectionList) =>
  [
    `# ${title}`,
    ...sectionList
      .filter(({ plainText }) => plainText.trim())
      .map((section) => `## ${section.title}\n${section.plainText}`),
  ].join("\n\n");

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

// 복사 버튼이 실제로 복사하는 글: 부탁 문장 + agent.md
export const buildCopyText = (markdown, callName) =>
  fillCopyRequest(callName) + "\n\n---\n\n" + markdown;
