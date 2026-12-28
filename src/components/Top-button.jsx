// Top-button.jsx
import "../styles/top-button.css";

function handleTopClick() {
  window.scrollTo(0, 0);
}

export default function TopButton() {
  return (
    <div className="top-button">
      <button
        type="button"
        className="top-button__button"
        onClick={handleTopClick}
        aria-label="맨 위로 이동"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden="true"
        >
          <path d="M3 13 L10 6 L17 13" />
        </svg>
        TOP
      </button>
    </div>
  );
}
