// Item-card.jsx
import NicknamePicker from "./Nickname-picker";
import SpeechBubble from "./Speech-bubble";
import { detailText } from "../data/detail";
import "../styles/item-card.css";

const NEXT_ICON = "M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5";
const RESTART_ICON = "M4 4.5v5h5M4.6 9.5A8 8 0 1 1 4 13.5";

// 캐릭터가 지금 읽는 칸을 자기 말투로 설명해 주는 카드입니다.
export default function ItemCard({
  item,
  callName,
  nickname,
  change,
  voice,
  label,
  isEnd,
  copyLabel,
  onCopyClick,
  onNextClick,
  onNicknameChange,
}) {
  const nextLabel = isEnd ? detailText.restart : detailText.next;

  return (
    <section className="item-card" aria-label={item.name}>
      <div className={`item-card__picture item-card__picture--${item.id}`}>
        <SpeechBubble
          callName={callName}
          change={change}
          voice={voice}
          label={label}
          copyLabel={copyLabel}
          onCopyClick={onCopyClick}
        />
        {/* key가 바뀌면 그림이 새로 그려져서 말할 때마다 폴짝 뜁니다. */}
        <img
          key={voice.title}
          className="pixel-image item-card__image"
          src={item.imageUrl}
          alt={item.name}
          width="180"
          height="190"
        />
        <button
          type="button"
          className="item-card__next"
          aria-label={nextLabel}
          title={nextLabel}
          onClick={onNextClick}
        >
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
            <path d={isEnd ? RESTART_ICON : NEXT_ICON} />
          </svg>
        </button>
      </div>

      <NicknamePicker
        nicknameList={item.nicknameList}
        nickname={nickname}
        callName={callName}
        onNicknameChange={onNicknameChange}
      />
    </section>
  );
}
