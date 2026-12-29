// character-card.jsx: 캐릭터 카드 한 장 (카드 전체가 상세로 가는 링크)
import { Link } from "react-router-dom";
import "../styles/character-card.css";

export default function CharacterCard({
  id,
  name,
  category,
  imageUrl,
  description,
  hashtags,
}) {
  return (
    <Link to={`/items/${id}`} className="character-card">
      {/* 그림이 없으면 CSS의 회색 바탕만 보인다 */}
      <div
        className="character-card__picture"
        style={
          imageUrl ? { background: `var(--color-character-${id})` } : undefined
        }
      >
        {imageUrl && (
          <img
            className="character-card__image pixel-image"
            src={imageUrl}
            alt={name}
          />
        )}
      </div>

      <div className="character-card__body">
        <div className="character-card__title-row">
          <h2 className="character-card__name">{name}</h2>
          {/* 데이터에 # 이 붙은 항복 화면에서 지우기 */}
          <span className="character-card__category">
            {category.replace("#", "")}
          </span>
        </div>
        <p className="character-card__description">{description}</p>
        <ul className="character-card__chips chip-list">
          {hashtags.map((tag) => (
            <li key={tag} className="chip-list__item">
              {tag}
            </li>
          ))}
        </ul>
        <b className="character-card__more">자세히 보기 →</b>
      </div>
    </Link>
  );
}
