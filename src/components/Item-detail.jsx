// Item-detail.jsx
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AgentFile from "./Agent-file";
import ItemCard from "./Item-card";
import { detailText, languageList } from "../data/detail";
import {
  JUMP_LOCK_MS,
  findActiveIndex,
  scrollToSection,
} from "../utils/detail-scroll";
import {
  COPIED_MS,
  DEFAULT_NICKNAME,
  MAX_NICKNAME_LENGTH,
  TONE_SECTION,
  buildCopyText,
  buildSectionList,
} from "../utils/item";

const COPY_MESSAGE = {
  copied: detailText.copyDone,
  failed: detailText.copyFailed,
};

export default function ItemDetail({ item }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [language, setLanguage] = useState(languageList[0].code);
  const [nickname, setNickname] = useState("");
  const [copyState, setCopyState] = useState("ready");

  const fileBodyRef = useRef(null);
  const lockUntilRef = useRef(0);
  const activeIndexRef = useRef(0);

  const callName = nickname.trim() || DEFAULT_NICKNAME;
  const sectionList = buildSectionList(item, callName, language);
  const copyText = buildCopyText(item, callName, language);
  const { copyLabel } = languageList.find(({ code }) => code === language);

  function showSection(index) {
    activeIndexRef.current = index;
    setActiveIndex(index);
  }

  function jumpToSection(index, behavior = "smooth") {
    lockUntilRef.current = Date.now() + JUMP_LOCK_MS;
    scrollToSection(fileBodyRef.current, index, behavior);
    showSection(index);
  }

  // 언어마다 글 길이가 달라서, 바꾼 뒤에도 읽던 칸이 그대로 보이게 자리를 다시 맞춥니다.
  useLayoutEffect(() => {
    lockUntilRef.current = Date.now() + JUMP_LOCK_MS;
    scrollToSection(fileBodyRef.current, activeIndexRef.current, "instant");
  }, [language]);

  function handleFileScroll() {
    // 탭을 눌러 내려가는 동안 지나치는 칸마다 탭이 바뀌지 않게 막습니다.
    if (Date.now() < lockUntilRef.current) return;
    showSection(findActiveIndex(fileBodyRef.current));
  }

  function handleLanguageChange(nextLanguage) {
    setLanguage(nextLanguage);
    setCopyState("ready");
  }

  // 호칭이 실제로 들어가는 말투 칸을 보여 줘야 무엇이 바뀌는지 알 수 있습니다.
  function handleNicknameChange(event) {
    setNickname(
      event.target.value.replace(/["\n]/g, "").slice(0, MAX_NICKNAME_LENGTH),
    );
    setCopyState("ready");

    const toneIndex = sectionList.findIndex(
      ({ name }) => name === TONE_SECTION,
    );
    if (activeIndex !== toneIndex) jumpToSection(toneIndex);
  }

  async function handleCopyClick() {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopyState("copied");
      setTimeout(() => setCopyState("ready"), COPIED_MS);
    } catch {
      // 브라우저가 복사를 막았거나 지원하지 않을 때
      setCopyState("failed");
    }
  }

  return (
    <main className="item page-width">
      <nav className="item__path" aria-label="현재 위치">
        <Link to="/items" className="item__back" aria-label={detailText.back}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 12H4.5" />
            <path d="M11 5.5 4.5 12l6.5 6.5" />
          </svg>
        </Link>
        <Link to="/items">{detailText.list}</Link>
        <span aria-hidden="true">›</span>
        <b>{item.name}</b>
      </nav>

      <h1 className="item__name">{item.name}</h1>
      <p className="item__headline">{item.headline}</p>

      <div className="item__layout">
        <ItemCard
          item={item}
          callName={callName}
          nickname={nickname}
          activeSection={sectionList[activeIndex]}
          onNicknameChange={handleNicknameChange}
        />

        <div>
          <AgentFile
            sectionList={sectionList}
            activeIndex={activeIndex}
            language={language}
            fileBodyRef={fileBodyRef}
            onTabClick={(index) => jumpToSection(index)}
            onLanguageChange={handleLanguageChange}
            onScroll={handleFileScroll}
          />

          <p className="item__legend">{detailText.nicknameLegend}</p>
          <button
            type="button"
            className="primary-button item__copy"
            onClick={handleCopyClick}
          >
            {copyState === "copied" ? detailText.copied : copyLabel}
          </button>
          <p className="item__copy-message" aria-live="polite">
            {COPY_MESSAGE[copyState] ??
              `${detailText.copyReady} · ${copyText.length}자`}
          </p>
        </div>
      </div>
    </main>
  );
}
