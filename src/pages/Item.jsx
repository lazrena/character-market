// Item.jsx
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  COPIED_MS,
  MAX_NICKNAME_LENGTH,
  DEFAULT_NICKNAME,
  TONE_SECTION,
  EXAMPLE_SECTION,
  SECTION_SHORT,
  findItem,
  fillNickname,
  toDisplay,
  withJosa,
  buildCopyText,
} from "../utils/item";
import "../styles/item.css";

// 호칭이 들어가는 줄은 노란색으로 강조한다
const NICKNAME_LINE_START = "• 사용자 호칭";

// 줄바꿈을 줄 단위 요소로 나눠 보여 준다
function Lines({ text }) {
  return (
    <div>
      {text.split("\n").map((line, i) => (
        <p
          key={i}
          className={
            line.startsWith(NICKNAME_LINE_START)
              ? "item__line item__line--nickname"
              : "item__line"
          }
        >
          {line}
        </p>
      ))}
    </div>
  );
}

export default function Item() {
  const { id } = useParams();
  const item = findItem(id);

  const [active, setActive] = useState(0);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const [isNaming, setIsNaming] = useState(false);
  const [nickname, setNickname] = useState("");
  const [copied, setCopied] = useState(false);
  const [isCopyFailed, setIsCopyFailed] = useState(false);

  if (!item) {
    return (
      <main className="item item--missing page-width">
        <p>캐릭터를 찾을 수 없어요.</p>
        <Link to="/items" className="text-link">
          ← 캐릭터 목록
        </Link>
      </main>
    );
  }

  const callName = nickname.trim() || DEFAULT_NICKNAME;
  const copyText = buildCopyText(item, callName);
  const show = (text) => toDisplay(fillNickname(text, callName));

  const toneIndex = item.sections.findIndex((s) => s.name === TONE_SECTION);
  const sections = item.sections.map((s, i) => ({
    name: s.name,
    short: SECTION_SHORT[s.name] ?? "",
    text: show(s.ko),
    guide: s.guide,
    subGuide: s.subGuide,
    isActive: i === active && !isNaming && !isAllOpen,
  }));
  const allSections = [
    ...sections,
    {
      name: EXAMPLE_SECTION,
      short: SECTION_SHORT[EXAMPLE_SECTION],
      text: show(item.example),
    },
  ];
  const shown = sections[isNaming && toneIndex >= 0 ? toneIndex : active];

  const nowName = isAllOpen ? "전체" : shown.name;
  const nowShort = isAllOpen
    ? sections.length + "칸과 예시까지 한 번에"
    : shown.short;

  const guideTitle = isNaming
    ? "호칭"
    : isAllOpen
      ? "전체"
      : active + 1 + "/" + sections.length + " " + shown.name;
  const guideRole = isNaming
    ? callName + ", 이렇게 부를게요!"
    : isAllOpen
      ? callName + ", 이게 제 설명서 전부입니다."
      : callName + ", " + shown.guide;
  const guideChange = isNaming
    ? TONE_SECTION + " 칸에 이 호칭이 들어가요."
    : isAllOpen
      ? "궁금한 칸을 누르면 하나씩 설명해 드려요."
      : shown.subGuide;

  const barLabel = isCopyFailed
    ? "복사하지 못했어요. 다시 눌러 주세요"
    : copied
      ? "이제 내 AI 채팅창에 붙여넣어 보세요"
      : "부탁 문장도 함께 복사돼요. AI 채팅창에 붙여넣기만 하세요 · " +
        copyText.length +
        "자";
  const ctaLabel = copied ? "복사됨 ✓" : "agent.md 복사하기";

  const pick = (i) => {
    setActive(i);
    setIsNaming(false);
    setIsAllOpen(false);
  };
  const pickAll = () => {
    setIsAllOpen(true);
    setIsNaming(false);
  };
  const changeNickname = (e) => {
    setNickname(
      e.target.value.replace(/["\n]/g, "").slice(0, MAX_NICKNAME_LENGTH),
    );
    setIsNaming(true);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setIsCopyFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      // 브라우저가 복사를 막았거나 지원하지 않을 때
      setCopied(false);
      setIsCopyFailed(true);
    }
  };

  return (
    <main className="item page-width">
      <Link to="/items" className="text-link">
        ← 캐릭터 목록
      </Link>

      <div className="item__intro">
        <div className="item__picture">
          {item.imageUrl && (
            <img
              className="item__picture-image pixel-image"
              src={item.imageUrl}
              alt={item.name}
            />
          )}
        </div>
        <div>
          <div className="item__title-row">
            <b className="item__name">{item.name}</b>
            <span className="item__category">{item.category}</span>
          </div>
          <h1 className="item__headline">{item.headline}</h1>
          <ul className="chip-list">
            {item.hashtags.map((tag) => (
              <li key={tag} className="chip-list__item">
                #{tag}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="primary-button item__copy"
            onClick={copy}
          >
            {ctaLabel}
          </button>
          <p className="item__copy-message" aria-live="polite">
            {barLabel}
          </p>
          <ol className="item__steps">
            <li>
              <b>1. 복사</b>
            </li>
            <li>
              <b>2. AI 채팅창에 붙여넣기</b>
            </li>
            <li>
              <b>3. 확인</b>
            </li>
          </ol>
        </div>
      </div>

      <section className="item__reader">
        <h2 className="item__reader-title">agent.md 읽어 보기</h2>
        <p className="item__reader-lead">
          agent.md는 AI에게 주는 설명서예요. 칸을 누르면{" "}
          {withJosa(item.name, "이", "가")} 설명해 줘요.
        </p>

        <div className="item__columns">
          <div className="item__menu">
            <button
              type="button"
              className="item__menu-button"
              onClick={pickAll}
              aria-pressed={isAllOpen}
            >
              전체 보기
            </button>
            {sections.map((sec, i) => (
              <button
                key={sec.name}
                type="button"
                className="item__menu-button"
                onClick={() => pick(i)}
                aria-pressed={sec.isActive}
              >
                {sec.name}
              </button>
            ))}
          </div>

          <div
            className={
              isAllOpen ? "item__panel item__panel--all" : "item__panel"
            }
          >
            <div className="item__panel-head">
              <h3 className="item__panel-title">{nowName}</h3>
              <span className="item__short">{nowShort}</span>
            </div>

            {isAllOpen ? (
              <div
                className="item__all"
                tabIndex={0}
                role="region"
                aria-label="agent.md 전체"
              >
                {allSections.map((part) => (
                  <div key={part.name} className="item__part">
                    <div className="item__part-head">
                      <h4 className="item__part-title">{part.name}</h4>
                      <span className="item__short">{part.short}</span>
                    </div>
                    <Lines text={part.text} />
                  </div>
                ))}
              </div>
            ) : (
              <Lines text={shown.text} />
            )}

            <div className="item__nickname">
              <label className="item__nickname-label" htmlFor="nickname">
                <b className="item__nickname-name">호칭</b>
                <span>나를 뭐라고 부를까요?</span>
              </label>
              <input
                id="nickname"
                className="item__nickname-input"
                type="text"
                maxLength={MAX_NICKNAME_LENGTH}
                value={nickname}
                onChange={changeNickname}
                onFocus={() => setIsNaming(true)}
                placeholder="예: 형님, 대장, 선배"
                autoComplete="off"
              />
              <span className="item__nickname-count">
                {nickname.length + "/" + MAX_NICKNAME_LENGTH}
              </span>
            </div>
          </div>

          <div>
            <div className="item__bubble" aria-live="polite">
              <div className="item__bubble-title">{guideTitle}</div>
              <div className="item__bubble-message">{guideRole}</div>
              <div className="item__bubble-tip">{guideChange}</div>
            </div>
            {item.imageUrl && (
              <img
                className="item__guide-image pixel-image"
                src={item.imageUrl}
                alt=""
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
