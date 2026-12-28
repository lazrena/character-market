// Agent-file.jsx
import AgentSection from "./Agent-section";
import { agentFileText, languageList } from "../data/detail";
import "../styles/agent-file.css";
import "../styles/highlight.css";

export default function AgentFile({
  sectionList,
  activeIndex,
  language,
  change,
  editor,
  fileBodyRef,
  onTabClick,
  onLanguageChange,
  onScroll,
  onRollClick,
  onUndoClick,
  onDraftChange,
}) {
  return (
    <div className="agent-file">
      <div className="agent-file__top">
        <b className="agent-file__name">{agentFileText.fileName}</b>

        <div
          className="agent-file__tabs"
          role="group"
          aria-label={agentFileText.tabsLabel}
        >
          {sectionList.map(({ name, title }, index) => (
            <button
              key={name}
              type="button"
              className="agent-file__tab"
              aria-pressed={index === activeIndex}
              onClick={() => onTabClick(index)}
            >
              {title}
            </button>
          ))}
        </div>

        <div
          className="agent-file__languages"
          role="group"
          aria-label={agentFileText.languageLabel}
        >
          {languageList.map(({ code, label, description }) => (
            <button
              key={code}
              type="button"
              className="agent-file__language"
              aria-pressed={code === language}
              aria-label={description}
              onClick={() => onLanguageChange(code)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="agent-file__body"
        ref={fileBodyRef}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-label={agentFileText.contentLabel}
      >
        {sectionList.map((section, index) => (
          <AgentSection
            key={section.name}
            section={section}
            language={language}
            isActive={index === activeIndex}
            isEditing={section.name === editor.editingName}
            draft={editor.draft}
            change={change}
            onEditClick={() => editor.openEditor(section.name)}
            onRollClick={() => onRollClick(section.name)}
            onUndoClick={() => onUndoClick(section.name)}
            onDraftChange={onDraftChange}
            onSaveClick={editor.saveEditor}
            onCancelClick={editor.closeEditor}
          />
        ))}
      </div>
    </div>
  );
}
