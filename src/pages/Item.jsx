// Item.jsx
import { Link, useParams } from "react-router-dom";
import ItemDetail from "../components/Item-detail";
import Landscape from "../components/Landscape";
import { detailText } from "../data/detail";
import { findItem } from "../utils/item";
import "../styles/item.css";

export default function Item() {
  const { id } = useParams();
  const item = findItem(id);

  if (!item) {
    return (
      <main className="item item--missing page-width">
        <p>{detailText.missing}</p>
        <Link to="/items" className="primary-button">
          {detailText.missingButton}
        </Link>
      </main>
    );
  }

  // key를 주면 다른 캐릭터로 옮길 때 읽던 칸과 호칭이 처음으로 돌아갑니다.
  return (
    <>
      <ItemDetail key={item.id} item={item} />
      <Landscape />
    </>
  );
}
