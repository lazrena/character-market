// Footer.jsx
import { items } from "../data/items.js";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner page-width">
        <div>
          <b className="footer__name">페르페르 스튜디오</b>
          <p className="footer__team">불4조 · KANT 팀 프로젝트</p>
        </div>

        <div className="footer__faces" aria-hidden="true">
          {items.map(({ id, imageUrl }) => (
            <img
              key={id}
              className="pixel-image"
              src={imageUrl}
              alt=""
              width="36"
              height="38"
            />
          ))}
        </div>
        <p className="footer__year">© 2026 12</p>
      </div>
    </footer>
  );
}
