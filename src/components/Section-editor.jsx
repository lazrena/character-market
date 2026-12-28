// Section-editor.jsx
import { useEffect, useRef } from "react";
import { agentFileText } from "../data/detail";
import "../styles/section-editor.css";

const LETTERS_PER_ROW = 46;
const MIN_ROWS = 5;
const MAX_ROWS = 18;

// 글이 스크롤 없이 보이도록 줄 수를 어림합니다.
function countRows(draft) {
  const rowCount = draft
    .split("\n")
    .reduce(
      (sum, line) => sum + Math.ceil((line.length + 1) / LETTERS_PER_ROW),
      0,
    );
  return Math.min(MAX_ROWS, Math.max(MIN_ROWS, rowCount));
}

export default function SectionEditor({
  title,
  draft,
  onDraftChange,
  onSaveClick,
  onCancelClick,
}) {
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current.focus({ preventScroll: true });
  }, []);

  function handleKeyDown(event) {
    // 한글을 조합하는 중에 누른 Esc는 글자 조합만 끝냅니다.
    if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
    onCancelClick();
  }

  return (
    <div className="section-editor">
      <textarea
        ref={textareaRef}
        className="section-editor__text"
        rows={countRows(draft)}
        value={draft}
        aria-label={`${title} 칸 ${agentFileText.edit}`}
        onChange={(event) => onDraftChange(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className="section-editor__buttons">
        <button
          type="button"
          className="section-editor__button section-editor__button--save"
          onClick={onSaveClick}
        >
          {agentFileText.save}
        </button>
        <button
          type="button"
          className="section-editor__button"
          onClick={onCancelClick}
        >
          {agentFileText.cancel}
        </button>
      </div>
    </div>
  );
}
