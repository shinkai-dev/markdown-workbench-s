window.MarkdownViewer = window.MarkdownViewer || {
};
(function(M) {
  var key = 'markdown-viewer-settings-v5', defaults = {
    theme: 'dark', fontSize: 16, lineHeight: 1.85, docWidth: 1000, tocOpen: false, numbered: false, codeWrap: false, language: 'en', allowRemoteImages: false
  };
  M.settings = Object.assign({
  }, defaults);
  M.loadSettings = function() {
    try {
      var x = JSON.parse(localStorage.getItem(key) || '{}');
      if (!x || typeof x !== 'object' || Array.isArray(x)) x = {};
      var loaded = Object.assign({}, defaults, x);
      function boundedNumber(value, fallback, min, max, integer) {
        var number = Number(value);
        if (!Number.isFinite(number)) number = fallback;
        number = Math.max(min, Math.min(max, number));
        return integer ? Math.round(number) : number;
      }
      M.settings = {
        theme: ['system', 'light', 'dark', 'high-contrast'].indexOf(loaded.theme) >= 0 ? loaded.theme : defaults.theme,
        fontSize: boundedNumber(loaded.fontSize, defaults.fontSize, 12, 24, true),
        lineHeight: boundedNumber(loaded.lineHeight, defaults.lineHeight, 1.2, 2.5, false),
        docWidth: boundedNumber(loaded.docWidth, defaults.docWidth, 520, 1400, true),
        tocOpen: loaded.tocOpen === true,
        numbered: loaded.numbered === true,
        codeWrap: loaded.codeWrap === true,
        language: loaded.language === 'en' || loaded.language === 'ja' ? loaded.language : defaults.language,
        allowRemoteImages: loaded.allowRemoteImages === true
      };
    } catch (e) {
      M.settings = Object.assign({}, defaults);
      if (M.notify) M.notify('Settings could not be loaded; using defaults');
    }
  };
  M.saveSettings = function() {
    try {
      localStorage.setItem(key, JSON.stringify(M.settings))
    } catch (e) {
      if (M.notify) M.notify('Failed to save settings')
    }
    if (M.vscode && M.onSettingsChanged) M.onSettingsChanged(M.settings);
  };
  M.loadSettings()
})(window.MarkdownViewer);
