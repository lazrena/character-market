import { useEffect, useRef, useState } from "react";
import { copyText } from "../utils/copy-text";

// "복사됨" 표시를 보여 주는 시간
const COPIED_MS = 1500;
// 이만큼 연달아 실패하면 직접 복사하는 창을 연다
const MAX_FAIL_COUNT = 2;

export function useCopy() {
  const [hasCopied, setHasCopied] = useState(false);
  const [isLabelCopied, setIsLabelCopied] = useState(false);
  const [failCount, setFailCount] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function resetCopy() {
    clearTimeout(timerRef.current);
    setHasCopied(false);
    setIsLabelCopied(false);
    setFailCount(0);
  }

  function showCopied() {
    clearTimeout(timerRef.current);
    setHasCopied(true);
    setIsLabelCopied(true);
    setFailCount(0);
    setIsDialogOpen(false);
    timerRef.current = setTimeout(() => setIsLabelCopied(false), COPIED_MS);
  }

  async function copy(text) {
    if (await copyText(text)) {
      showCopied();
      return;
    }
    const nextFailCount = failCount + 1;
    setHasCopied(false);
    setIsLabelCopied(false);
    setFailCount(nextFailCount);
    setIsDialogOpen(nextFailCount >= MAX_FAIL_COUNT);
  }

  return {
    hasCopied,
    isLabelCopied,
    failCount,
    hasFailedAgain: failCount >= MAX_FAIL_COUNT,
    isDialogOpen,
    copy,
    resetCopy,
    showCopied,
    closeDialog: () => setIsDialogOpen(false),
  };
}
