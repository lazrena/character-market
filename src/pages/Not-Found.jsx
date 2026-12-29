// Item.jsx
import { Link } from "react-router-dom";
import "../styles/item.css";

export default function NotFound() {
  return (
    <main className="item item--missing page-width">
      <p>해당 페이지는 존재하지 않습니다.</p>
      <Link to="/" className="primary-button">
        메인으로 돌아가기
      </Link>
    </main>
  );
}
