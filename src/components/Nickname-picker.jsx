// Nickname-picker.jsx
import { detailText } from "../data/detail";
import { MAX_NICKNAME_LENGTH } from "../utils/item";
import "../styles/nickname-picker.css";

export default function NicknamePicker({
  nicknameList,
  nickname,
  callName,
  onNicknameChange,
}) {
  return (
    <div className="nickname-picker">
      <label className="nickname-picker__label" htmlFor="nickname">
        {detailText.nicknameLabel}
      </label>
      <input
        id="nickname"
        className="nickname-picker__input"
        type="text"
        maxLength={MAX_NICKNAME_LENGTH}
        value={nickname}
        onChange={(event) => onNicknameChange(event.target.value)}
        placeholder={nicknameList[0]}
        autoComplete="off"
      />
      <div
        className="nickname-picker__cards"
        role="group"
        aria-label={detailText.nicknameCardsLabel}
      >
        {nicknameList.map((name) => (
          <button
            key={name}
            type="button"
            className="nickname-picker__card"
            aria-pressed={name === callName}
            onClick={() => onNicknameChange(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
