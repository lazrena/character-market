// Copy-dialog.jsx
import { useEffect, useRef } from "react";
import { copyDialogText } from "../data/detail";
import "../styles/copy-dialog.css";

// 브라우저가 복사를 계속 막을 때, 글을 직접 복사할 수 있게 보여 주는 창입니다.
export default function CopyDialog({ text, onCopy, onClose }) {
  const dialogRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    textareaRef.current.select();
    textareaRef.current.scrollTop = 0;
    return () => dialog.close();
  }, []);

  function handleCopy() {
    // 브라우저가 글을 다 복사한 다음에 창을 닫습니다.
    setTimeout(onCopy, 0);
  }

  return (
    <dialog
      ref={dialogRef}
      className="copy-dialog"
      aria-labelledby="copy-dialog-title"
      onCancel={onClose}
    >
      <h2 id="copy-dialog-title" className="copy-dialog__title">
        {copyDialogText.title}
      </h2>
      <p>{copyDialogText.guide}</p>
      <textarea
        ref={textareaRef}
        className="copy-dialog__text"
        readOnly
        value={text}
        aria-label={copyDialogText.contentLabel}
        onCopy={handleCopy}
      />
      <button type="button" className="copy-dialog__close" onClick={onClose}>
        {copyDialogText.close}
      </button>
    </dialog>
  );
}
