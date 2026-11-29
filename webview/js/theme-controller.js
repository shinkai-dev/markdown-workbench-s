window.MarkdownViewer = window.MarkdownViewer || {
};
(function(M) {
  M.applySettings = function() {
    var s = M.settings, root = document.documentElement, theme = s.theme;
    if (theme === 'system') {
      var dark = matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'dark': 'light'
    } else root.dataset.theme = theme === 'dark' ? 'dark': theme === 'high-contrast' ? 'high-contrast': 'light';
    root.style.setProperty('--font-size', s.fontSize + 'px');
    root.style.setProperty('--line-height', s.lineHeight);
    root.style.setProperty('--doc-width', s.docWidth + 'px');
    var t = document.querySelector('.theme-select');
    if (t) t.value = s.theme
  };

  // System theme is a live setting: follow OS color-scheme changes while the
  // preview remains open, and redraw Mermaid so its generated colors match.
  var systemColorScheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function onSystemColorSchemeChange() {
    if (!M.settings || M.settings.theme !== 'system') return;
    M.applySettings();
    if (M.redrawMermaid) M.redrawMermaid();
  }
  if (systemColorScheme) {
    if (typeof systemColorScheme.addEventListener === 'function') systemColorScheme.addEventListener('change', onSystemColorSchemeChange);
    else if (typeof systemColorScheme.addListener === 'function') systemColorScheme.addListener(onSystemColorSchemeChange);
  }
  M.toggleDark = function() {
    M.settings.theme =(M.settings.theme === 'dark' ? 'light': 'dark');
    M.saveSettings();
    M.applySettings();
    M.redrawMermaid()
  }
})(window.MarkdownViewer);
