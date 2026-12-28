// Item-card.jsx
import { detailText } from "../data/detail";
import { MAX_NICKNAME_LENGTH } from "../utils/item";
import "../styles/item-card.css";

// 캐릭터가 지금 읽는 칸을 풀어서 말해 주는 카드입니다.
export default function ItemCard({
  item,
  callName,
  nickname,
  activeSection,
  onNicknameChange,
}) {
  return (
    <section className="item-card" aria-label={item.name}>
      <div className={`item-card__picture item-card__picture--${item.id}`}>
        <img
          className="pixel-image"
          src={item.imageUrl}
          alt={item.name}
          width="180"
          height="190"
        />
      </div>

      <div className="item-card__bubble" aria-live="polite">
        <p className="item-card__guide">
          {callName}, {activeSection.guide}
        </p>
        <p className="item-card__sub-guide">{activeSection.subGuide}</p>
      </div>

      <div className="item-card__nickname">
        <label className="item-card__label" htmlFor="nickname">
          {detailText.nicknameLabel}
        </label>
        <input
          id="nickname"
          className="item-card__input"
          type="text"
          maxLength={MAX_NICKNAME_LENGTH}
          value={nickname}
          onChange={onNicknameChange}
          placeholder={detailText.nicknamePlaceholder}
          autoComplete="off"
        />
      </div>
    </section>
  );
}
