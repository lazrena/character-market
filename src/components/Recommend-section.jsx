// Recommend-section.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { items } from "../data/items.js";
import CharacterCard from "./Character-card.jsx";
import "../styles/recommend-section.css";

const RECOMMEND_COUNT = 3;

// 남은 목록에서 한 명씩 빼기 때문에 같은 캐릭터가 두 번 나오지 않는다
function pickRandomItems(itemList, count) {
  const remainingItems = [...itemList];
  const pickedItems = [];

  while (pickedItems.length < count && remainingItems.length > 0) {
    const randomIndex = Math.floor(Math.random() * remainingItems.length);
    const [pickedItem] = remainingItems.splice(randomIndex, 1);
    pickedItems.push(pickedItem);
  }

  return pickedItems;
}

// 추천 캐릭터 구역 (메인에 들어올 때마다 3명을 새로 뽑음)
export default function RecommendSection() {
  const [recommendedItems] = useState(() =>
    pickRandomItems(items, RECOMMEND_COUNT),
  );

  return (
    <section id="characters" className="recommend-section page-width">
      <div className="recommend-section__heading-row">
        <h2 className="recommend-section__heading">추천 캐릭터</h2>
        <Link to="/items" className="text-link">
          전체 보기 →
        </Link>
      </div>

      <div className="recommend-section__cards">
        {recommendedItems.map((item) => (
          <CharacterCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
