// Item-path.jsx
import { Link } from "react-router-dom";
import { detailText } from "../data/detail";

export default function ItemPath({ name }) {
  return (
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
      <b>{name}</b>
    </nav>
  );
}
