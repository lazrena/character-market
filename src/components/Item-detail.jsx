// Item-detail.jsx
import { useState } from "react";
import AgentFile from "./Agent-file";
import CopyDialog from "./Copy-dialog";
import ItemCard from "./Item-card";
import ItemPath from "./Item-path";
import { detailText, languageList } from "../data/detail";
import { voices } from "../data/voices";
import { useAgentEdit } from "../hooks/use-agent-edit";
import { useCopy } from "../hooks/use-copy";
import { useFileScroll } from "../hooks/use-file-scroll";
import {
  buildCopyText,
  buildMarkdown,
  buildSectionList,
} from "../utils/agent-file";
import { MAX_NICKNAME_LENGTH, TONE_SECTION } from "../utils/item";

export default function ItemDetail({ item }) {
  const [isLastStep, setIsLastStep] = useState(false);
  const [language, setLanguage] = useState(languageList[0].code);
  const [nickname, setNickname] = useState("");
  // 방금 바뀐 곳. count가 올라가면 같은 곳이 또 바뀌어도 다시 반짝입니다.
  const [change, setChange] = useState({ target: "", index: 0, count: 0 });

  // 아무것도 적지 않으면 캐릭터가 원래 부르는 호칭을 씁니다.
  const callName = nickname.trim() || item.nicknameList[0];
  const editor = useAgentEdit(item, callName, language);
  const copy = useCopy();
  const { activeIndex, fileBodyRef, showSection, jumpToSection, handleScroll } =
    useFileScroll({ language, change, onSectionChange: handleSectionChange });

  const isKorean = language === "ko";
  const sectionList = buildSectionList(item, editor.edit, callName, language);
  // 고치는 중인 칸은 저장하기 전이라도 보이는 대로 복사합니다.
  const copySectionList = sectionList.map((section) =>
    section.name === editor.editingName
      ? { ...section, plainText: editor.draft }
      : section,
  );
  const koreanTitle = editor.edit.rolledName || item.name;
  const text = buildCopyText(
    buildMarkdown(isKorean ? koreanTitle : item.nameEn, copySectionList),
    callName,
  );

  const activeSection = sectionList[activeIndex];
  const isEnd = isLastStep || copy.hasCopied || copy.failCount > 0;

  function getVoiceName() {
    if (copy.hasCopied) return "copied";
    if (copy.hasFailedAgain) return "failedAgain";
    if (copy.failCount > 0) return "failed";
    return isLastStep ? "last" : activeSection.name;
  }

  function getCopyLabel() {
    if (copy.isLabelCopied) return detailText.copied;
    if (copy.failCount > 0) return detailText.copyAgain;
    return languageList.find(({ code }) => code === language).copyLabel;
  }

  function handleSectionChange() {
    setIsLastStep(false);
    copy.resetCopy();
  }

  function handleLanguageChange(nextLanguage) {
    editor.saveEditor();
    setLanguage(nextLanguage);
    copy.resetCopy();
  }

  // 호칭이 실제로 들어가는 말투 칸을 보여 줘야 무엇이 바뀌는지 알 수 있습니다.
  function handleNicknameChange(nextNickname) {
    const index = sectionList.findIndex(({ name }) => name === TONE_SECTION);
    editor.saveEditor();
    setNickname(
      nextNickname.replace(/["\n]/g, "").slice(0, MAX_NICKNAME_LENGTH),
    );
    setChange({ target: "nickname", index, count: change.count + 1 });
    if (activeIndex !== index) jumpToSection(index);
    else showSection(index);
  }

  function handleRollClick(name) {
    const index = sectionList.findIndex((section) => section.name === name);
    editor.roll(name);
    setChange({ target: name, index, count: change.count + 1 });
    showSection(index);
  }

  function handleUndoClick(name) {
    editor.undo(name);
    copy.resetCopy();
  }

  function handleCancelEdit() {
    editor.closeEditor();
    copy.resetCopy();
  }

  function handleDraftChange(draft) {
    editor.changeDraft(draft);
    copy.resetCopy();
  }

  // 예시까지 다 보면 복사를 안내하고, 그다음에는 처음으로 돌아갑니다.
  function handleNextClick() {
    if (isEnd) jumpToSection(0);
    else if (activeIndex === sectionList.length - 1) setIsLastStep(true);
    else jumpToSection(activeIndex + 1);
  }

  return (
    <main className="item page-width">
      <ItemPath name={item.name} />
      <h1 className="item__name">{item.name}</h1>
      <p className="item__headline">{item.headline}</p>

      <div className="item__layout">
        <ItemCard
          item={item}
          callName={callName}
          nickname={nickname}
          change={change}
          voice={voices[item.id][getVoiceName()]}
          label={
            isEnd
              ? detailText.lastStep
              : `${activeIndex + 1}/${sectionList.length} ${activeSection.title}`
          }
          isEnd={isEnd}
          copyLabel={isEnd && !copy.hasCopied ? getCopyLabel() : ""}
          onCopyClick={() => copy.copy(text)}
          onNextClick={handleNextClick}
          onNicknameChange={handleNicknameChange}
        />

        <div>
          <AgentFile
            sectionList={sectionList}
            activeIndex={activeIndex}
            language={language}
            change={change}
            editor={{
              ...editor,
              closeEditor: handleCancelEdit,
            }}
            fileBodyRef={fileBodyRef}
            onTabClick={jumpToSection}
            onLanguageChange={handleLanguageChange}
            onScroll={handleScroll}
            onRollClick={handleRollClick}
            onUndoClick={handleUndoClick}
            onDraftChange={handleDraftChange}
          />
          <p className="item__legend">{detailText.legend}</p>
          <button
            type="button"
            className="primary-button item__copy"
            onClick={() => copy.copy(text)}
          >
            {getCopyLabel()}
          </button>
          <p className="item__copy-message">
            {detailText.copyReady} · {text.length}자
          </p>
        </div>
      </div>

      {copy.isDialogOpen && (
        <CopyDialog
          text={text}
          onCopy={copy.showCopied}
          onClose={copy.closeDialog}
        />
      )}
    </main>
  );
}
