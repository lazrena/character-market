import { useLayoutEffect, useRef, useState } from "react";
import {
  JUMP_LOCK_MS,
  SCROLL_IDLE_MS,
  findActiveIndex,
  revealRolledText,
  scrollToSection,
} from "../utils/detail-scroll";

// 지금 읽는 칸과 파일 스크롤을 맞춘다. 칸이 바뀌면 onSectionChange를 부른다
export function useFileScroll({ language, change, onSectionChange }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const fileBodyRef = useRef(null);
  const lockUntilRef = useRef(0);
  const activeIndexRef = useRef(0);
  const scrollTopRef = useRef(0);

  function showSection(index) {
    activeIndexRef.current = index;
    setActiveIndex(index);
    onSectionChange();
  }

  function jumpToSection(index) {
    lockUntilRef.current = Date.now() + JUMP_LOCK_MS;
    scrollToSection(fileBodyRef.current, index, "smooth");
    showSection(index);
  }

  // 언어마다 글 길이가 달라서, 바꾼 뒤에도 읽던 칸이 그대로 보이게 자리를 다시 맞춘다
  useLayoutEffect(() => {
    lockUntilRef.current = Date.now() + JUMP_LOCK_MS;
    scrollToSection(fileBodyRef.current, activeIndexRef.current, "instant");
  }, [language]);

  // 주사위로 바뀐 글자가 화면에 그려진 다음에 그 자리를 보여 준다
  useLayoutEffect(() => {
    if (change.count === 0 || change.target === "nickname") return;
    lockUntilRef.current = Date.now() + JUMP_LOCK_MS;
    revealRolledText(fileBodyRef.current, change.index);
    scrollTopRef.current = fileBodyRef.current.scrollTop;
  }, [change]);

  function handleScroll() {
    // 반짝임이 끝날 때 위치는 그대로인데 스크롤 신호가 늦게 오기도 해서 거른다
    const { scrollTop } = fileBodyRef.current;
    if (scrollTop === scrollTopRef.current) return;
    scrollTopRef.current = scrollTop;

    // 탭을 눌러 내려가는 동안 지나치는 칸마다 탭이 바뀌지 않게 막는다
    const now = Date.now();
    if (now < lockUntilRef.current) {
      lockUntilRef.current = Math.max(
        lockUntilRef.current,
        now + SCROLL_IDLE_MS,
      );
      return;
    }
    const index = findActiveIndex(fileBodyRef.current);
    if (index !== activeIndex) showSection(index);
  }

  return { activeIndex, fileBodyRef, showSection, jumpToSection, handleScroll };
}
