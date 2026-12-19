/**
 * keyboard.js - 键盘导航
 */

document.addEventListener('keydown', (e) => {
  const active = document.activeElement;
  const tag = active.tagName;
  if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || active.isContentEditable || tag === 'SELECT' || tag === 'TEXTAREA') return;

  if (/^[1-5]$/.test(e.key)) {
    if (e.repeat || e.shiftKey || (tag === 'INPUT' && !active.closest('#options'))) return;
    const letter = 'ABCDE'[Number(e.key) - 1];
    const input = document.querySelector(`#options input[value="${letter}"]:enabled`);
    if (!input) return;

    const q = App.getCurrentQuestion();
    if (!q || Storage.getAnswer(q.id)) return;
    e.preventDefault();
    // 复用鼠标选择逻辑，多选题选满后再提交。
    input.click();
    if (App.selected.size === q.answer.length) App.submitAnswer();
    return;
  }

  if (tag === 'INPUT' && !(/^[qe]$/i.test(e.key) && active.closest('#options'))) return;

  switch (e.key) {
    case 'q':
    case 'Q':
    case 'ArrowLeft':
      e.preventDefault();
      App.prev();
      break;
    case 'e':
    case 'E':
    case 'ArrowRight':
      e.preventDefault();
      App.next();
      break;
    case ' ':
    case 'Enter':
      // 空格或回车提交（如果未提交）
      if (!document.getElementById('submit-btn').disabled) {
        e.preventDefault();
        App.submitAnswer();
      }
      break;
    case 'f':
    case 'F':
      // F 键收藏
      e.preventDefault();
      App.toggleFavorite();
      break;
    case 'r':
    case 'R':
      // R 键重置（需确认）
      e.preventDefault();
      App.resetCurrent();
      break;
  }
});
