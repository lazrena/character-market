// Character-card.jsx
import { Link } from "react-router-dom";
import "../styles/character-card.css";

// 캐릭터 카드 컴포넌트 (누르면 그 캐릭터의 상세로 이동)
export default function CharacterCard({ item }) {
  const { id, name, category, description, hashtags, imageUrl } = item;

  return (
    <Link to={`/items/${id}`} className="character-card">
      <div
        className="character-card__picture"
        style={{ backgroundColor: `var(--color-character-${id})` }}
      >
        <img
          className="character-card__image pixel-image"
          src={imageUrl}
          alt=""
        />
      </div>

      <div className="character-card__text">
        <h3 className="character-card__heading">
          <span className="character-card__name">{name}</span>
          <span className="character-card__category">{category}</span>
        </h3>
        <p className="character-card__description">{description}</p>

        <ul className="character-card__hashtags chip-list">
          {hashtags.map((hashtag) => (
            <li key={hashtag} className="chip-list__item">
              {hashtag}
            </li>
          ))}
        </ul>

        <span className="character-card__more">자세히 보기 →</span>
      </div>
    </Link>
  );
}
