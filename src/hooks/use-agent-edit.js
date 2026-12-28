import { useState } from "react";
import {
  buildDraft,
  clearSection,
  emptyEdit,
  rollSection,
  saveDraft,
} from "../utils/agent-edit";

// 연필과 주사위로 바꾼 내용을 기억한다
export function useAgentEdit(item, callName, language) {
  const [edit, setEdit] = useState(emptyEdit);
  const [editingName, setEditingName] = useState("");
  const [draft, setDraft] = useState("");

  function getSavedEdit() {
    if (!editingName) return edit;
    return saveDraft(item, edit, {
      name: editingName,
      language,
      callName,
      draft,
    });
  }

  function closeEditor() {
    setEditingName("");
    setDraft("");
  }

  // 다른 칸을 고치거나 굴리거나 언어를 바꿔도 쓰던 글이 사라지지 않게 먼저 저장한다
  function saveEditor() {
    setEdit(getSavedEdit());
    closeEditor();
  }

  function openEditor(name) {
    const nextEdit = getSavedEdit();
    setEdit(nextEdit);
    setEditingName(name);
    setDraft(buildDraft(item, nextEdit, { name, language, callName }));
  }

  function roll(name) {
    setEdit(rollSection(item, getSavedEdit(), name));
    closeEditor();
  }

  function undo(name) {
    setEdit(clearSection(edit, name, language));
  }

  return {
    edit,
    editingName,
    draft,
    changeDraft: setDraft,
    openEditor,
    closeEditor,
    saveEditor,
    roll,
    undo,
  };
}
