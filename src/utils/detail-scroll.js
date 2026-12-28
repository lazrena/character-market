// 상세 화면에서 칸 탭과 파일 스크롤을 맞추는 함수

// 부드럽게 내려가는 동안 스크롤로 탭이 바뀌지 않게 막는 시간
export const JUMP_LOCK_MS = 700;
// 칸 제목이 파일 칸 위에서 이만큼(px) 안으로 오면 그 칸을 읽는 것으로 봅니다.
const READING_OFFSET = 90;
// 칸이 탭에 딱 붙지 않게 띄우는 간격(px)
const JUMP_GAP = 6;
// 맨 끝까지 내렸는지 볼 때 소수점 오차를 넘겨 주는 값(px)
const SCROLL_END_GAP = 4;

function getSectionTop(fileBody, section) {
  return (
    section.getBoundingClientRect().top - fileBody.getBoundingClientRect().top
  );
}

export function scrollToSection(fileBody, index, behavior) {
  const isMotionReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  fileBody.scrollTo({
    top:
      fileBody.scrollTop +
      getSectionTop(fileBody, fileBody.children[index]) -
      JUMP_GAP,
    behavior: isMotionReduced ? "instant" : behavior,
  });
}

export function findActiveIndex(fileBody) {
  const sectionElements = [...fileBody.children];
  const isScrolledToEnd =
    fileBody.scrollTop + fileBody.clientHeight >=
    fileBody.scrollHeight - SCROLL_END_GAP;
  if (isScrolledToEnd) return sectionElements.length - 1;

  const activeIndex = sectionElements.findLastIndex(
    (section) => getSectionTop(fileBody, section) <= READING_OFFSET,
  );
  return Math.max(activeIndex, 0);
}
