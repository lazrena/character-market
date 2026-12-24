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
  splitGuide,
  buildMarkdown,
} from "../utils/item";

// 줄바꿈을 줄 단위 요소로 나눠 보여 준다
function Lines({ text }) {
  return (
    <div>
      {text.split("\n").map((line, i) => (
        <p key={i}>{line}</p>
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

  if (!item) {
    return (
      <main>
        <p>캐릭터를 찾을 수 없어요.</p>
        <Link to="/items">← 캐릭터 목록</Link>
      </main>
    );
  }

  const callName = nickname.trim() || DEFAULT_NICKNAME;
  const markdown = buildMarkdown(item, callName);
  const show = (text) => toDisplay(fillNickname(text, callName));

  const toneIndex = item.sections.findIndex((s) => s.name === TONE_SECTION);
  const sections = item.sections.map((s, i) => ({
    name: s.name,
    short: SECTION_SHORT[s.name] ?? "",
    text: show(s.ko),
    guide: splitGuide(s.guide),
    isActive: i === active && !isNaming && !isAllOpen,
  }));
  const allSections = [
    ...sections,
    { name: EXAMPLE_SECTION, short: SECTION_SHORT[EXAMPLE_SECTION], text: show(item.example) },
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
      : callName + ", " + shown.guide[0];
  const guideChange = isNaming
    ? TONE_SECTION + " 칸에 이 호칭이 들어가요."
    : isAllOpen
      ? "궁금한 칸을 누르면 하나씩 설명해 드려요."
      : shown.guide[1];

  const barLabel = copied
    ? "이제 내 AI의 설정 칸에 붙여넣고 말을 걸어 보세요"
    : "agent.md 전체가 복사돼요 · 글자 수 " + markdown.length + "자";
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
    setNickname(e.target.value.replace(/["\n]/g, "").slice(0, MAX_NICKNAME_LENGTH));
    setIsNaming(true);
  };
  const copy = () => {
    navigator.clipboard?.writeText(markdown).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <main>
      <Link to="/items">← 캐릭터 목록</Link>

      <div>
        <div>
          {item.imageUrl && <img src={item.imageUrl} alt={item.name} />}
        </div>
        <div>
          <div>
            <b>{item.name}</b>
            <span>{item.category}</span>
          </div>
          <h1>{item.headline}</h1>
          <div>
            {item.hashtags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
          <button type="button" onClick={copy}>
            {ctaLabel}
          </button>
          <p aria-live="polite">{barLabel}</p>
          <ol>
            <li><b>1. 복사</b></li>
            <li><b>2. 붙여넣기</b></li>
            <li><b>3. 확인</b></li>
          </ol>
        </div>
      </div>

      <section>
        <h2>agent.md 읽어 보기</h2>
        <p>
          agent.md는 AI에게 주는 설명서예요. 칸을 누르면 {withJosa(item.name, "이", "가")}{" "}
          설명해 줘요.
        </p>

        <div>
          <div>
            <button type="button" onClick={pickAll} aria-pressed={isAllOpen}>
              전체 보기
            </button>
            {sections.map((sec, i) => (
              <button
                key={sec.name}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={sec.isActive}
              >
                {sec.name}
              </button>
            ))}
          </div>

          <div>
            <div>
              <h3>{nowName}</h3>
              <span>{nowShort}</span>
            </div>

            {isAllOpen ? (
              <div tabIndex={0} role="region" aria-label="agent.md 전체">
                {allSections.map((part) => (
                  <div key={part.name}>
                    <div>
                      <h4>{part.name}</h4>
                      <span>{part.short}</span>
                    </div>
                    <Lines text={part.text} />
                  </div>
                ))}
              </div>
            ) : (
              <Lines text={shown.text} />
            )}

            <div>
              <label htmlFor="nickname">
                <b>호칭</b>
                <span>나를 뭐라고 부를까요?</span>
              </label>
              <input
                id="nickname"
                type="text"
                maxLength={MAX_NICKNAME_LENGTH}
                value={nickname}
                onChange={changeNickname}
                onFocus={() => setIsNaming(true)}
                placeholder="예: 형님, 대장, 선배"
                autoComplete="off"
              />
              <span>{nickname.length + "/" + MAX_NICKNAME_LENGTH}</span>
            </div>
          </div>

          <div>
            <div aria-live="polite">
              <div>{guideTitle}</div>
              <div>{guideRole}</div>
              <div>{guideChange}</div>
            </div>
            {item.imageUrl && <img src={item.imageUrl} alt="" />}
          </div>
        </div>
      </section>
    </main>
  );
}
