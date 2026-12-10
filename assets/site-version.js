// 每次發布前依 AGENTS.md 遞增版本號。
(() => {
  const version = '1.12.5';
  // 校園 modal 內嵌頁不顯示版本角標，避免「框中框」干擾
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === '1' && window.parent && window.parent !== window) return;
  } catch (_) {}
  const badge = document.createElement('small');
  badge.id = 'site-version';
  badge.textContent = 'v' + version;
  badge.setAttribute('aria-label', '網站版本 ' + version);
  badge.style.cssText = `
    position: fixed;
    right: max(4px, env(safe-area-inset-right));
    bottom: max(2px, env(safe-area-inset-bottom));
    z-index: 2147483647;
    padding: 1px 5px;
    border-radius: 5px;
    background: #fffaf0;
    color: #674423;
    font: 600 11px/1.4 system-ui, sans-serif;
    pointer-events: none;
    user-select: none;
  `;
  document.body.append(badge);
})();
