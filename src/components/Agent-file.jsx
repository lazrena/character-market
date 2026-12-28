// Agent-file.jsx
import { agentFileText, languageList } from "../data/detail";
import "../styles/agent-file.css";

export default function AgentFile({
  sectionList,
  activeIndex,
  language,
  fileBodyRef,
  onTabClick,
  onLanguageChange,
  onScroll,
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
        {sectionList.map(({ name, title, lineList }, index) => (
          <section
            key={name}
            className={
              index === activeIndex
                ? "agent-file__section agent-file__section--active"
                : "agent-file__section"
            }
            lang={language}
          >
            <h2 className="agent-file__title">{title}</h2>
            {lineList.map(({ number, text, hasNickname }) => (
              <p
                key={number}
                className={
                  hasNickname
                    ? "agent-file__line agent-file__line--nickname"
                    : "agent-file__line"
                }
              >
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
