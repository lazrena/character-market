// Agent-section.jsx
import SectionEditor from "./Section-editor";
import SectionTools from "./Section-tools";
import { rollTips } from "../data/detail";

// agent.md의 한 칸입니다. 제목 옆 아이콘으로 고치거나 주사위를 굴립니다.
export default function AgentSection({
  section,
  language,
  isActive,
  isEditing,
  draft,
  change,
  onEditClick,
  onRollClick,
  onUndoClick,
  onDraftChange,
  onSaveClick,
  onCancelClick,
}) {
  // 노란색은 방금 바뀐 곳에만 쓰고, 먼저 바꾼 곳은 밑줄로만 남깁니다.
  function getHighlightClass(type) {
    const isNickname = type === "nickname";
    const isJustChanged =
      change.target === (isNickname ? "nickname" : section.name);
    if (isJustChanged) return `highlight highlight--${type}`;
    if (isNickname && !change.target) return "highlight";
    return "highlight highlight--quiet";
  }

  return (
    <section
      className={
        isActive
          ? "agent-file__section agent-file__section--active"
          : "agent-file__section"
      }
      lang={language}
    >
      <div className="agent-file__title-row">
        <h2 className="agent-file__title">{section.title}</h2>
        {!isEditing && (
          <SectionTools
            title={section.title}
            rollTip={section.canRoll ? rollTips[section.name] : ""}
            isChanged={section.isChanged}
            onEditClick={onEditClick}
            onRollClick={onRollClick}
            onUndoClick={onUndoClick}
          />
        )}
      </div>

      {isEditing ? (
        <SectionEditor
          title={section.title}
          draft={draft}
          onDraftChange={onDraftChange}
          onSaveClick={onSaveClick}
          onCancelClick={onCancelClick}
        />
      ) : (
        section.lineList.map(({ number, segmentList }) => (
          <p key={number} className="agent-file__line">
            {segmentList.map(({ start, type, text }) =>
              type === "plain" ? (
                text
              ) : (
                // 바뀔 때마다 key가 달라져서 다시 반짝입니다.
                <span
                  key={`${start}-${change.count}`}
                  className={getHighlightClass(type)}
                  data-rolled={type === "rolled" ? "" : undefined}
                >
                  {text}
                </span>
              ),
            )}
          </p>
        ))
      )}
    </section>
  );
}
