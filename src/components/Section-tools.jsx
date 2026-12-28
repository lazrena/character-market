// Section-tools.jsx
import { useId } from "react";
import { agentFileText } from "../data/detail";
import "../styles/section-tools.css";

const ICON_PROPS = {
  className: "section-tools__icon",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

// 되돌리기는 바꾼 뒤에만 나오므로, 연필과 주사위 자리가 밀리지 않게 맨 왼쪽에 둡니다.
export default function SectionTools({
  title,
  rollTip,
  isChanged,
  onEditClick,
  onRollClick,
  onUndoClick,
}) {
  const tipId = useId();

  return (
    <div className="section-tools">
      {isChanged && (
        <button
          type="button"
          className="section-tools__button"
          aria-label={`${title} 칸 ${agentFileText.undo}`}
          title={agentFileText.undo}
          onClick={onUndoClick}
        >
          <svg {...ICON_PROPS}>
            <path d="M4 4.5v5h5M4.6 9.5A8 8 0 1 1 4 13.5" />
          </svg>
        </button>
      )}

      <button
        type="button"
        className="section-tools__button"
        aria-label={`${title} 칸 ${agentFileText.edit}`}
        title={agentFileText.edit}
        onClick={onEditClick}
      >
        <svg {...ICON_PROPS}>
          <path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-4-4L4 16v4z" />
          <path d="M13.5 6.5l4 4" />
        </svg>
      </button>

      {rollTip && (
        <div className="section-tools__roll">
          <button
            type="button"
            className="section-tools__button section-tools__button--roll"
            aria-label={`${title} 칸 ${agentFileText.roll}`}
            aria-describedby={tipId}
            onClick={onRollClick}
          >
            <svg {...ICON_PROPS}>
              <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
              <g fill="currentColor" stroke="none">
                <circle cx="8.5" cy="8.5" r="1.6" />
                <circle cx="15.5" cy="8.5" r="1.6" />
                <circle cx="12" cy="12" r="1.6" />
                <circle cx="8.5" cy="15.5" r="1.6" />
                <circle cx="15.5" cy="15.5" r="1.6" />
              </g>
            </svg>
          </button>
          <span id={tipId} role="tooltip" className="section-tools__tip">
            {rollTip}
          </span>
        </div>
      )}
    </div>
  );
}
