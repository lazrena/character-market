// 글을 복사하는 함수. 정말 복사됐을 때만 true를 돌려준다

// 새 복사 기능이 막힌 브라우저를 위한 예전 방식
function copyWithSelection(text) {
  const textarea = document.createElement("textarea");
  const focusedElement = document.activeElement;
  textarea.value = text;
  textarea.style.cssText = "position: fixed; top: 0; opacity: 0;";
  document.body.append(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
    focusedElement?.focus({ preventScroll: true });
  }
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithSelection(text);
  }
}
