// Speech-bubble.jsx
import "../styles/speech-bubble.css";

export default function SpeechBubble({
  callName,
  change,
  voice,
  label,
  copyLabel,
  onCopyClick,
}) {
  const isNicknameChanged = change.target === "nickname";

  return (
    <div className="speech-bubble">
      <div aria-live="polite">
        <span className="speech-bubble__label">{label}</span>
        <p className="speech-bubble__title">
          {/* 글자 수가 같은 호칭으로 바꿔도 다시 반짝이게 key를 바꿉니다. */}
          <span
            key={isNicknameChanged ? change.count : 0}
            className={
              isNicknameChanged ? "highlight highlight--nickname" : "highlight"
            }
          >
            {callName}
          </span>
          {`!\n${voice.title}`}
        </p>
        <p className="speech-bubble__description">{voice.description}</p>
      </div>
      {copyLabel && (
        <button
          type="button"
          className="speech-bubble__copy"
          onClick={onCopyClick}
        >
          {copyLabel}
        </button>
      )}
    </div>
  );
}
