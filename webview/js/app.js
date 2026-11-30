window.MarkdownViewer = window.MarkdownViewer || {
};
(function(M) {
  M.vscode = typeof acquireVsCodeApi === 'function' ? acquireVsCodeApi(): null;
  if (M.vscode && document.body) document.body.classList.add('mv-preview-boot');
  var I18N = {
    ja: {
      settings: '表示設定', toc: '目次', openSidebar: 'サイドバーを開く', searchToc: '目次を検索', open: '開く', notLoaded: '未読込', loading: 'Markdownファイルを開くか、ここへドラッグ＆ドロップしてください', emptyTitle: 'Markdown Viewer', emptyText: 'Markdownファイルを開くか、ここへドラッグ＆ドロップしてください。', theme: 'テーマ', system: 'システム', light: 'ライト', dark: 'ダーク', contrast: 'ハイコントラスト', fontSize: '文字サイズ', fontSizeMinus: '−', fontSizePlus: '＋', lineHeight: '行間', documentWidth: '本文幅', language: '言語', english: 'English', japanese: '日本語', close: '閉じる', widthMinus: '−', widthPlus: '＋', empty: 'Markdownドキュメントは空です。', characters: '{n}文字', csvExportCancelled: 'CSVの保存をキャンセルしました', rendering: '描画中…', renderError: '読み込み・描画エラー', failed: '処理に失敗しました', copied: 'コピーしました', codeCopied: 'コードをコピーしました', clipboardUnavailable: 'クリップボードを利用できません', codeCopy: 'コピー', codeWrap: '折り返し', codeCollapse: '折りたたみ', codeExpand: '展開', copyColumn: '列をコピー', tableFirstColumn: '先頭列固定', tableFirstRow: '先頭行固定', tableBoth: '両方固定', tableResetColumns: '列幅リセット', tableResetSize: '表サイズリセット', tableCopy: 'コピー', tableCsv: 'CSV', columnActions: '列の操作', filterColumn: '絞り込み', filterAllClear: 'すべて解除', sortAscending: '昇順', sortDescending: '降順', sortClear: '並べ替え解除', filterTitle: '「{title}」を絞り込み', filterInput: '文字を入力', filterSpecial: '特殊条件', filterValues: '値', filterValueSearch: '値を検索', filterValuesTruncated: '他 {n} 件は省略中（値検索で絞り込めます）', filterApply: '適用', filterReset: '解除', emptyValue: '空白', nonEmptyValue: '空白以外', filteringSummary: '{active}列で絞り込み中 · {shown} / {total} 行', tableFiltered: '表を絞り込みました', columnFilterCleared: '列の絞り込みを解除しました', allTableFiltersCleared: '表の絞り込みをすべて解除しました', sortCleared: '表の並べ替えを解除しました', sortedAscending: '昇順に並べ替えました', sortedDescending: '降順に並べ替えました', columnCopied: '列をコピーしました', tableCopied: '表をコピーしました', csvSaved: 'CSVを保存しました', csvSaveFailed: 'CSV保存に失敗しました', tableWidthChanged: '表の横幅を変更しました', tableSizeChanged: '表サイズを変更しました', columnWidthResize: '列幅を変更', mermaidZoom: '倍率', mermaidZoomOut: '縮小', mermaidZoomIn: '拡大', mermaidSource: 'ソースも表示', mermaidOpen: '図だけ表示', popupBlocked: '新しいタブを開けませんでした。ポップアップを許可してください。', mermaidDiagram: 'Mermaid図', tocGoTo: '{title}へ移動', mermaidError: 'Mermaid描画エラー', mermaidLoading: '図を描画しています…', mermaidNotLoaded: 'Mermaidが読み込まれていません。vendor/mermaid.min.js に公式Mermaid 10.9.8のUMD版を配置してください。', documentSearch: 'ページ内検索', searchPlaceholder: '検索語を入力', searchResults: '検索結果：{n}件', searchClose: '閉じる', searchPrevious: '前の検索結果', searchNext: '次の検索結果', allowRemoteImages: 'リモート画像を読み込む', allowRemoteImagesTrustNote: '信頼済みワークスペースでのみ有効です', remoteImageLoadFailed: 'リモート画像を読み込めませんでした', remoteImageClickToLoad: 'クリックで画像を表示'
    }, en: {
      settings: 'Display Settings', toc: 'Table of Contents', openSidebar: 'Open sidebar', searchToc: 'Search TOC', open: 'Open', notLoaded: 'Not loaded', loading: 'Open a local Markdown file or drag and drop it here.', emptyTitle: 'Markdown Viewer', emptyText: 'Open a Markdown file or drag and drop it here.', theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark', contrast: 'High Contrast', fontSize: 'Font size', fontSizeMinus: '−', fontSizePlus: '＋', lineHeight: 'Line height', documentWidth: 'Document width', language: 'Language', english: 'English', japanese: 'Japanese', close: 'Close', widthMinus: '−', widthPlus: '＋', empty: 'The Markdown document is empty.', characters: '{n} characters', csvExportCancelled: 'CSV export cancelled', rendering: 'Rendering…', renderError: 'Load/render error', failed: 'Operation failed.', copied: 'Copied', codeCopied: 'Code copied.', clipboardUnavailable: 'Clipboard is unavailable.', codeCopy: 'Copy', codeWrap: 'Wrap', codeCollapse: 'Collapse', codeExpand: 'Expand', copyColumn: 'Copy column', tableFirstColumn: 'Freeze first column', tableFirstRow: 'Freeze header row', tableBoth: 'Freeze both', tableResetColumns: 'Reset column widths', tableResetSize: 'Reset table size', tableCopy: 'Copy', tableCsv: 'CSV', columnActions: 'Column actions', filterColumn: 'Filter', filterAllClear: 'Clear all', sortAscending: 'Sort ascending', sortDescending: 'Sort descending', sortClear: 'Clear sort', filterTitle: 'Filter “{title}”', filterInput: 'Enter text', filterSpecial: 'Special conditions', filterValues: 'Values', filterValueSearch: 'Search values', filterValuesTruncated: '{n} more values hidden — use value search to narrow', filterApply: 'Apply', filterReset: 'Clear', emptyValue: 'Blank', nonEmptyValue: 'Non-blank', filteringSummary: 'Filtering {active} column(s) · {shown} / {total} rows', tableFiltered: 'Table filtered', columnFilterCleared: 'Column filter cleared', allTableFiltersCleared: 'All table filters cleared', sortCleared: 'Sort cleared', sortedAscending: 'Sorted ascending', sortedDescending: 'Sorted descending', columnCopied: 'Column copied', tableCopied: 'Table copied', csvSaved: 'CSV saved', csvSaveFailed: 'Failed to save CSV', tableWidthChanged: 'Table width changed', tableSizeChanged: 'Table size changed', columnWidthResize: 'Resize column width', mermaidZoom: 'Zoom', mermaidZoomOut: 'Zoom out', mermaidZoomIn: 'Zoom in', mermaidSource: 'Show source', mermaidOpen: 'Open diagram', popupBlocked: 'The new tab could not be opened. Please allow pop-ups.', mermaidDiagram: 'Mermaid diagram', tocGoTo: 'Go to {title}', mermaidError: 'Mermaid rendering error', mermaidLoading: 'Rendering diagram…', mermaidNotLoaded: 'Mermaid is not loaded. Place the official Mermaid 10.9.8 UMD build at vendor/mermaid.min.js.', documentSearch: 'Find in document', searchPlaceholder: 'Find', searchResults: 'Results: {n}', searchClose: 'Close search', searchPrevious: 'Previous match', searchNext: 'Next match', allowRemoteImages: 'Load remote images', allowRemoteImagesTrustNote: 'Only takes effect in trusted workspaces', remoteImageLoadFailed: 'Could not load the remote image', remoteImageClickToLoad: 'Click to load image'
    }
  };
  M.t = function(key) {
    var lang = M.settings && M.settings.language === 'en' ? 'en': 'ja';
    return(I18N[lang] && I18N[lang][key]) || I18N.ja[key] || key;
  };
  M.updateSidebarButton = function() {
    var b = document.getElementById('toc-btn'), w = document.querySelector('.workspace');
    if ( ! b || ! w) return;
    var open = ! w.classList.contains('sidebar-collapsed');
    b.textContent = open ? '×': '☰';
    b.title = open ? M.t('close'): M.t('openSidebar') || 'Open sidebar';
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-expanded', String(open));
  };
  M.toggleSidebar = function() {
    var w = document.querySelector('.workspace');
    if ( ! w) return;
    w.classList.toggle('sidebar-collapsed');
    M.settings.tocOpen = ! w.classList.contains('sidebar-collapsed');
    M.saveSettings();
    M.updateSidebarButton();
  };
  M.refreshText = function() {
    var map = {
      'open-btn': 'open', 'settings-btn': 'settings', 'font-size-minus': 'fontSizeMinus', 'font-size-plus': 'fontSizePlus', 'width-minus': 'widthMinus', 'width-plus': 'widthPlus'
    };
    Object.keys(map).forEach(function(id) {
      var e = document.getElementById(id);
      if (e) e.textContent = M.t(map[id]);
    });
    document.querySelectorAll('.font-size-control .toolbar-label').forEach(function(e) { e.textContent = M.t('fontSize'); });
    document.querySelectorAll('.document-width-control .toolbar-label').forEach(function(e) { e.textContent = M.t('documentWidth'); });
    var search = document.querySelector('.toc-search');
    if (search) {
      search.placeholder = M.t('searchToc');
      search.setAttribute('aria-label', M.t('searchToc'));
    }
    var status = document.getElementById('status');
    var fn = document.querySelector('.filename');
    if (status && fn &&(fn.textContent === I18N.ja.notLoaded || fn.textContent === I18N.en.notLoaded)) status.textContent = M.t('loading');
    if (M.refreshTableText) M.refreshTableText();
    if (M.refreshSearchText) M.refreshSearchText();
    if (M.refreshMermaidText) M.refreshMermaidText();
    if (M.refreshCodeText) M.refreshCodeText();
  };
  M.notify = function(s) {
    var t = document.getElementById('toast');
    t.textContent = s;
    t.classList.add('show');
    clearTimeout(t._x);
    t._x = setTimeout(function() {
      t.classList.remove('show')
    }, 2200)
  };
  M.copy = function(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function() {
      M.notify(msg || M.t('copied'))
    }).catch (function() {
      fallback(text, msg)
    });
    else fallback(text, msg);
    function fallback(x, m) {
      try {
        var a = document.createElement('textarea');
        a.setAttribute('data-mv-copy-fallback', 'true');
        a.value = x;
        document.body.appendChild(a);
        a.select();
        var copied = document.execCommand('copy');
        a.remove();
        if (copied) M.notify(m || M.t('copied'));
        else M.notify(M.t('clipboardUnavailable'));
      } catch (e) {
        var temporary = document.querySelector('textarea[data-mv-copy-fallback]');
        if (temporary) temporary.remove();
        M.notify(M.t('clipboardUnavailable'))
      }
    }
  };
  function shell() {
    var app = document.getElementById('app');
    var title = M.vscode ? 'Markdown Workbench S': 'Markdown Viewer';
    var openButton = M.vscode ? '': '<button class="icon-btn hide-small" id="open-btn">' + M.t('open') + '</button>';
    var initialContent = M.vscode ? '': '<div class="empty"><div class="empty-card"><h1>' + M.t('emptyTitle') + '</h1><p>' + M.t('emptyText') + '</p></div></div>';
    var initialStatus = M.vscode ? '': M.t('loading');
    var initialFilename = M.vscode ? '': M.t('notLoaded');
    app.innerHTML = '<div class="app-shell"><header class="topbar"><button class="icon-btn sidebar-toggle" id="toc-btn" aria-expanded="false">☰</button><strong class="brand">' + title + '</strong><span class="filename">' + initialFilename + '</span><div class="top-actions">' + openButton + '<button class="icon-btn" id="settings-btn">' + M.t('settings') + '</button></div></header><div class="workspace"><aside class="sidebar"><div class="sidebar-head"><h2 id="toc-title">' + M.t('toc') + '</h2></div><input class="toc-search" placeholder="' + M.t('searchToc') + '" aria-label="' + M.t('searchToc') + '"><ol class="toc"></ol></aside><main class="main"><div class="reading-toolbar"><span id="status">' + initialStatus + '</span><span class="spacer"></span><span class="toolbar-control font-size-control"><span class="toolbar-label">' + M.t('fontSize') + '</span><button class="toolbar-btn" id="font-size-minus" aria-label="' + M.t('fontSizeMinus') + '">' + M.t('fontSizeMinus') + '</button><button class="toolbar-btn" id="font-size-plus" aria-label="' + M.t('fontSizePlus') + '">' + M.t('fontSizePlus') + '</button></span><span class="toolbar-control document-width-control"><span class="toolbar-label">' + M.t('documentWidth') + '</span><button class="toolbar-btn" id="width-minus">' + M.t('widthMinus') + '</button><button class="toolbar-btn" id="width-plus">' + M.t('widthPlus') + '</button></span></div><article class="doc">' + initialContent + '</article></main></div></div>';
    document.getElementById('settings-btn').onclick = settings;
    document.getElementById('toc-btn').onclick = M.toggleSidebar;
    document.getElementById('font-size-minus').onclick = function() {
      setFontSize(M.settings.fontSize - 1);
    };
    document.getElementById('font-size-plus').onclick = function() {
      setFontSize(M.settings.fontSize + 1);
    };
    document.getElementById('width-minus').onclick = function() {
      M.settings.docWidth = Math.max(520, M.settings.docWidth - 60);
      M.saveSettings();
      M.applySettings();
    };
    document.getElementById('width-plus').onclick = function() {
      M.settings.docWidth = Math.min(1400, M.settings.docWidth + 60);
      M.saveSettings();
      M.applySettings();
    };
    if (M.settings.tocOpen !== true) {
      M.settings.tocOpen = false;
      M.saveSettings();
    }
    var workspace = document.querySelector('.workspace');
    workspace.classList.toggle('sidebar-collapsed', ! M.settings.tocOpen);
    M.updateSidebarButton();
    M.applySettings();
  }
  function settings() {
    var m = document.createElement('div');
    m.className = 'modal open';
    m.innerHTML = '<div class="modal-card"><h2>' + M.t('settings') + '</h2><div class="settings-grid"><label class="setting">' + M.t('theme') + '<select class="theme-select"><option value="system">' + M.t('system') + '</option><option value="light">' + M.t('light') + '</option><option value="dark">' + M.t('dark') + '</option><option value="high-contrast">' + M.t('contrast') + '</option></select></label><label class="setting">' + M.t('fontSize') + '<input class="font-size-input" type="number" min="12" max="24" step="1"></label><label class="setting">' + M.t('lineHeight') + '<input type="number" min="1.2" max="2.5" step=".05"></label><label class="setting">' + M.t('documentWidth') + '<input type="number" min="520" max="1400" step="20"></label><label class="setting">' + M.t('language') + '<select class="language-select"><option value="ja">' + M.t('japanese') + '</option><option value="en">' + M.t('english') + '</option></select></label><label class="setting">' + M.t('allowRemoteImages') + '<input class="remote-images-toggle" type="checkbox"><small class="setting-note">' + M.t('allowRemoteImagesTrustNote') + '</small></label></div><p><button class="toolbar-btn" data-close>' + M.t('close') + '</button></p></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function(e) {
      if (e.target === m) m.remove()
    });
    m.querySelector('.modal-card').addEventListener('click', function(e) {
      e.stopPropagation()
    });
    var theme = m.querySelector('.theme-select');
    theme.value = M.settings.theme;
    var ins = m.querySelectorAll('input');
    ins[0].value = M.settings.fontSize;
    ins[1].value = M.settings.lineHeight;
    ins[2].value = M.settings.docWidth;
    theme.onchange = function() {
      M.settings.theme = this.value;
      M.saveSettings();
      M.applySettings();
      M.redrawMermaid()
    };
    ins[0].onchange = function() {
      setFontSize(+this.value || 16);
    };
    ins[1].onchange = function() {
      M.settings.lineHeight = Math.max(1.2, Math.min(2.5, +this.value || 1.85));
      this.value = M.settings.lineHeight;
      M.saveSettings();
      M.applySettings()
    };
    ins[2].onchange = function() {
      M.settings.docWidth = Math.max(520, Math.min(1400, +this.value || 1000));
      this.value = M.settings.docWidth;
      M.saveSettings();
      M.applySettings()
    };
    var lang = m.querySelector('.language-select');
    lang.value = M.settings.language || 'ja';
    lang.onchange = function() {
      M.settings.language = this.value;
      M.saveSettings();
      m.remove();
      M.refreshText();
      M.updateSidebarButton()
    };
    var remoteToggle = m.querySelector('.remote-images-toggle');
    if (remoteToggle) {
      if (!M.vscode) {
        remoteToggle.closest('.setting').style.display = 'none';
      } else {
        remoteToggle.checked = !!M.settings.allowRemoteImages;
        remoteToggle.onchange = function() {
          M.settings.allowRemoteImages = !!this.checked;
          M.saveSettings();
        };
      }
    }
    m.querySelector('[data-close]').onclick = function() {
      m.remove()
    };
  }
  function setFontSize(value) {
    M.settings.fontSize = Math.max(12, Math.min(24, Number(value) || 16));
    document.querySelectorAll('.font-size-input').forEach(function(input) {
      input.value = M.settings.fontSize;
    });
    M.saveSettings();
    M.applySettings();
  }
  function normalizeSourceText(text) {
    return String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  }
  function normalizeVisibleText(text) {
    var value = String(text || '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').replace(/\s+/g, ' ').trim();
    try {
      return value.normalize('NFC');
    } catch (ignore) {
      return value;
    }
  }
  function stripMarkdownForMatch(text) {
    var value = String(text || '');
    function isPunctuation(ch) {
      return !!ch && /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/.test(ch);
    }
    function escapedAt(source, index) {
      var count = 0;
      for (var p = index - 1; p >= 0 && source.charAt(p) === '\\'; p--) count++;
      return (count % 2) === 1;
    }
    function findClosing(source, start, delimiter) {
      var pos = start;
      while ((pos = source.indexOf(delimiter, pos)) >= 0) {
        if (!escapedAt(source, pos)) return pos;
        pos += delimiter.length;
      }
      return -1;
    }
    function findEmphasisClosing(source, start, delimiter) {
      var pos = start;
      while ((pos = source.indexOf(delimiter, pos)) >= 0) {
        if (!escapedAt(source, pos)) {
          var prev = source.charAt(pos - 1), next = source.charAt(pos + delimiter.length);
          if ((delimiter === '_' || delimiter === '__') && /[A-Za-z0-9_]/.test(prev) && /[A-Za-z0-9_]/.test(next)) {
            pos += delimiter.length;
            continue;
          }
          return pos;
        }
        pos += delimiter.length;
      }
      return -1;
    }
    function findDestinationEnd(source, openIndex) {
      var depth = 0, quote = '';
      for (var i = openIndex + 1; i < source.length; i++) {
        var ch = source.charAt(i);
        if (escapedAt(source, i)) continue;
        if (quote) {
          if (ch === quote) quote = '';
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          continue;
        }
        if (ch === '(') depth++;
        else if (ch === ')') {
          if (depth === 0) return i;
          depth--;
        }
      }
      return -1;
    }
    function findLabelEnd(source, start) {
      var depth = 0;
      for (var i = start; i < source.length; i++) {
        if (escapedAt(source, i)) continue;
        if (source.charAt(i) === '[') depth++;
        else if (source.charAt(i) === ']') {
          if (depth === 0) return i;
          depth--;
        }
      }
      return -1;
    }
    function inlineVisible(source) {
      var out = '', i = 0;
      while (i < source.length) {
        var ch = source.charAt(i), pair = source.slice(i, i + 2), triple = source.slice(i, i + 3);
        if (ch === '\\' && i + 1 < source.length) {
          if (source.charAt(i + 1) === '\n') {
            i += 2;
            continue;
          }
          if (isPunctuation(source.charAt(i + 1))) {
            out += source.charAt(i + 1);
            i += 2;
            continue;
          }
        }
        if (ch === '`') {
          var run = 1;
          while (source.charAt(i + run) === '`') run++;
          var fence = new Array(run + 1).join('`');
          var codeEnd = findClosing(source, i + run, fence);
          if (codeEnd >= 0) {
            var code = source.slice(i + run, codeEnd).replace(/\r?\n/g, ' ');
            if (code.length >= 2 && /^\s[\s\S]*\s$/.test(code) && !/^\s*$/.test(code)) code = code.slice(1, -1);
            out += code;
            i = codeEnd + run;
            continue;
          }
        }
        if (pair === '![' || ch === '[') {
          var labelStart = i + (pair === '![' ? 2 : 1);
          var labelEnd = findLabelEnd(source, labelStart);
          if (labelEnd >= 0) {
            var next = source.charAt(labelEnd + 1);
            if (next === '(') {
              var destEnd = findDestinationEnd(source, labelEnd + 1);
              if (destEnd >= 0) {
                out += inlineVisible(source.slice(labelStart, labelEnd));
                i = destEnd + 1;
                continue;
              }
            }
            if (next === '[') {
              var refEnd = findLabelEnd(source, labelEnd + 2);
              if (refEnd >= 0) {
                out += inlineVisible(source.slice(labelStart, labelEnd));
                i = refEnd + 1;
                continue;
              }
            }
          }
        }
        if (ch === '<') {
          var tagEnd = source.indexOf('>', i + 1);
          if (tagEnd >= 0 && !escapedAt(source, tagEnd)) {
            var inside = source.slice(i + 1, tagEnd);
            // The renderer intentionally escapes raw HTML as text. Only Markdown
            // autolinks are rendered without their angle brackets, so preserve
            // HTML-looking text such as <script>...</script> for source matching.
            if (/^https?:\/\//i.test(inside) || /^[^ <>@]+@[^ <>@]+\.[^ <>@]+$/.test(inside)) {
              out += inside;
              i = tagEnd + 1;
              continue;
            }
          }
        }
        if (triple === '***' || triple === '___') {
          var triplePrevious = source.charAt(i - 1);
          var tripleNext = source.charAt(i + 3);
          var tripleCanOpen = triple !== '___' || !(/[A-Za-z0-9_]/.test(triplePrevious) && /[A-Za-z0-9_]/.test(tripleNext));
          if (tripleCanOpen) {
            var tripleEnd = findClosing(source, i + 3, triple);
            if (tripleEnd > i + 3) {
              var tripleBeforeClose = source.charAt(tripleEnd - 1);
              var tripleAfterClose = source.charAt(tripleEnd + 3);
              var tripleCanClose = triple !== '___' || !(/[A-Za-z0-9_]/.test(tripleBeforeClose) && /[A-Za-z0-9_]/.test(tripleAfterClose));
              if (tripleCanClose) {
                out += inlineVisible(source.slice(i + 3, tripleEnd));
                i = tripleEnd + 3;
                continue;
              }
            }
          }
        }
        var matched = false;
        var emphasis = ['**', '__', '~~', '*', '_'];
        for (var ei = 0; ei < emphasis.length; ei++) {
          var delimiter = emphasis[ei];
          if (source.slice(i, i + delimiter.length) !== delimiter) continue;
          var previous = source.charAt(i - 1);
          if ((delimiter === '_' || delimiter === '__') && /[A-Za-z0-9_]/.test(previous)) continue;
          var end = findEmphasisClosing(source, i + delimiter.length, delimiter);
          if (end <= i + delimiter.length) continue;
          var after = source.charAt(end + delimiter.length);
          if ((delimiter === '_' || delimiter === '__') && /[A-Za-z0-9_]/.test(after)) continue;
          out += inlineVisible(source.slice(i + delimiter.length, end));
          i = end + delimiter.length;
          matched = true;
          break;
        }
        if (matched) continue;
        if (ch === '\n') {
          out += ' ';
          i++;
          continue;
        }
        out += ch;
        i++;
      }
      return out;
    }
    var heading = value.match(/^\s{0,3}(#{1,10})[ \t]+(.*)$/);
    if (heading) value = heading[2].replace(/[ \t]+#+[ \t]*$/, '');
    value = value.replace(/^\s*(?:[-+*][ \t]+|\d+[.)][ \t]+)/, '');
    value = value.replace(/^\s*>[ \t]?/, '');
    value = value.replace(/^\s*\[[ xX]\][ \t]+/, '');
    var visible = inlineVisible(value).trim();
    if (typeof document !== 'undefined' && document.createElement) {
      try {
        var decoder = document.createElement('textarea');
        decoder.innerHTML = visible;
        visible = decoder.value;
      } catch (ignore) {}
    }
    return visible;
  }
  function prepareSourceLineCache(lines) {
    if (lines._mvMatchCache) return lines._mvMatchCache;
    var normalized = new Array(lines.length);
    var exact = Object.create(null);
    for (var i = 0; i < lines.length; i++) {
      var value = normalizeVisibleText(stripMarkdownForMatch(lines[i]));
      normalized[i] = value;
      if (value) {
        if ( ! exact[value]) exact[value] =[];
        exact[value].push(i);
      }
    }
    var cache = {
      normalized: normalized, exact: exact
    };
    try {
      Object.defineProperty(lines, '_mvMatchCache', {
        value: cache, configurable: true
      });
    } catch (ignore) {
      lines._mvMatchCache = cache;
    }
    return cache;
  }
  function firstIndexAtOrAfter(list, from) {
    var lo = 0, hi = list.length;
    while (lo < hi) {
      var mid =(lo + hi) >> 1;
      if (list[mid] < from) lo = mid + 1;
      else hi = mid;
    }
    return lo < list.length ? list[lo]: - 1;
  }
  function sourceLineMatches(line, visible, cachedValue) {
    var a = cachedValue !== undefined ? cachedValue: normalizeVisibleText(stripMarkdownForMatch(line));
    var b = normalizeVisibleText(visible);
    if ( ! a || ! b) return false;
    return a === b || a.indexOf(b) === 0 || b.indexOf(a) === 0 || a.indexOf(b) >= 0;
  }
  function findLineContaining(lines, anchor, from) {
    var wanted = normalizeVisibleText(anchor);
    if ( ! wanted) return - 1;
    var start = Math.max(0, from || 0);
    var cache = prepareSourceLineCache(lines);
    var exactList = cache.exact[wanted];
    if (exactList) {
      var exactHit = firstIndexAtOrAfter(exactList, start);
      if (exactHit >= 0) return exactHit;
    }
    // Most blocks are found near the current cursor. Keep the fast path bounded
    // so a large document cannot make source-map construction quadratic merely
    // because an anchor is slightly different from its Markdown source.
    var nearEnd = Math.min(lines.length, start +(wanted.length > 24 ? 120: 240));
    var prefix = wanted.length >= 8 ? wanted.slice(0, Math.min(48, wanted.length)): '';
    for (var i = start; i < nearEnd; i++) {
      var stripped = cache.normalized[i];
      if ( ! stripped) continue;
      if (sourceLineMatches(null, anchor, stripped)) return i;
      if (prefix &&(stripped.indexOf(prefix) >= 0 || wanted.indexOf(stripped) >= 0)) return i;
    }
    // Do not fall back to a full-document scan here. That fallback made source
    // map construction effectively quadratic on large documents when an anchor
    // could not be matched by the normal path. Source blocks are processed in
    // source order, so an exact cached match or a bounded nearby match is enough
    // for normal Markdown. Keeping this path bounded prevents a large document
    // from freezing the Webview before the double-click handler is installed.
    return - 1;
  }
  function directListItemText(el, firstLineOnly) {
    function visibleNodeText(node) {
      if (!node) return '';
      if (node.nodeType === 3) return node.nodeValue || '';
      if (node.nodeType !== 1) return '';
      if (node.tagName === 'UL' || node.tagName === 'OL' || node.tagName === 'INPUT') return '';
      if (node.tagName === 'BR') return '\n';
      if (node.tagName === 'IMG') return node.getAttribute('alt') || '';
      var out = '';
      for (var j = 0; j < node.childNodes.length; j++) out += visibleNodeText(node.childNodes[j]);
      return out;
    }
    var result = '';
    for (var i = 0; i < el.childNodes.length; i++) {
      var part = visibleNodeText(el.childNodes[i]);
      if (firstLineOnly && part.indexOf('\n') >= 0) {
        result += part.slice(0, part.indexOf('\n'));
        break;
      }
      result += part;
    }
    if (firstLineOnly) result = result.split('\n')[0];
    return result.replace(/\s+/g, ' ').trim();
  }
  function findSourceLocationForBlock(el, lines, from) {
    var start = Math.max(0, from || 0), i, anchor = '';
    if (el.classList.contains('mermaid-block')) {
      anchor = el._mermaidSource || '';
      var first = String(anchor).split('\n').filter(function(x) {
        return x.trim()
      })[0] || '';
      i = findLineContaining(lines, first, start);
      if (i >= 0) {
        for (var m = i; m >= start; m--) {
          if (/^\s*```[ \t]*mermaid\b/i.test(lines[m]) || /^\s*~~~[ \t]*mermaid\b/i.test(lines[m])) {
            i = m;
            break;
          }
        }
        return {
          line: i, column: 1, next: i + 1
        };
      }
    }
    if (el.classList.contains('code-wrap') || el.tagName === 'PRE') {
      var code = el.querySelector('code');
      var codeLines = String(code ? code.textContent: '').split('\n').filter(function(x) {
        return x.trim()
      });
      var codeFirst = codeLines[0] || '';
      i = findLineContaining(lines, codeFirst, start);
      if (i >= 0) {
        for (var c = i; c >= start; c--) {
          if (/^\s*(?:```|~~~)/.test(lines[c])) {
            i = c;
            break;
          }
        }
        return {
          line: i, column: 1, next: i + 1
        };
      }
    }
    if (el.classList.contains('md-table-block')) {
      // Table headers contain the interactive sort/filter/copy controls added
      // by table-controller.js. Using th.textContent here therefore includes
      // labels such as "Filter" and "Copy column", so the source row could
      // not be found and no cell received a source mapping. Use only the
      // actual header text when locating the Markdown table.
      var th = el.querySelector('thead th');
      var headerClone = th ? th.cloneNode(true): null;
      if (headerClone) {
        headerClone.querySelectorAll('.column-actions,.column-sort,.column-filter,.column-copy,.column-resizer').forEach(function(node) {
          node.remove()
        });
        anchor = headerClone.textContent || '';
      }
      if ( ! anchor) {
        var td = el.querySelector('tbody td');
        anchor = td ? td.textContent: '';
      }
      i = findLineContaining(lines, anchor, start);
      if (i >= 0) return {
        line: i, column: 1, next: i + 1
      };
    }
    if (el.tagName === 'LI') {
      // Map each rendered list item to its own Markdown source line. Do not use
      // textContent here because nested UL/OL text would make a parent item
      // contain all descendants and cause nested clicks to resolve to the parent.
      anchor = directListItemText(el);
    } else if (/^H[1-6]$/.test(el.tagName)) {
      anchor = el.textContent || '';
    } else if (el.tagName === 'BLOCKQUOTE') {
      var firstText = el.querySelector('p');
      anchor = firstText ? firstText.textContent: el.textContent;
    } else if (el.tagName === 'P') {
      anchor = el.textContent || '';
    }
    if (anchor) {
      var firstVisible = String(anchor).split(/\n/).map(function(x) {
        return x.trim()
      }).filter(Boolean)[0] || anchor;
      i = findLineContaining(lines, firstVisible, start);
      if (i >= 0) {
        // Paragraphs can contain multiple Markdown source lines but marked
        // renders them as one <p> with <br> elements when breaks=true. Keep
        // the complete source-line range on the block so a double-click can
        // resolve the actual clicked line instead of always returning to the
        // paragraph's first line.
        if (el.tagName === 'P') {
          var end = i + 1;
          while (end < lines.length && String(lines[end]).trim() !== '' && ! /^\s{0,3}(?:#{1,10})[ \t]+/.test(lines[end]) && ! /^\s*[-+*]\s+/.test(lines[end]) && ! /^\s*\d+[.)]\s+/.test(lines[end]) && ! /^\s*```/.test(lines[end]) && ! /^\s*~~~/.test(lines[end]) && ! /^\s*\|/.test(lines[end]) && ! /^\s{0,3}>/.test(lines[end])) {
            end++;
          }
          return {
            line: i, column: 1, next: end + 1, endLine: end
          };
        }
        return {
          line: i, column: 1, next: i + 1, endLine: i
        };
      }
    }
    return null;
  }
  function buildSourceMap(source, blocks) {
    var lines = normalizeSourceText(source).split('\n'), map =[], cursor = 0;
    Array.prototype.forEach.call(blocks, function(el) {
      var hit = findSourceLocationForBlock(el, lines, cursor);
      if ( ! hit) {
        // Do not fall back to the old index-based mapping. Once one block is
        // missed, index mapping makes every following block drift further away.
        // Instead, keep the cursor and leave this block unmapped.
        map.push(null);
        return;
      }
      map.push({
        line: hit.line + 1, column: hit.column || 1, endLine: hit.endLine != null ? hit.endLine + 1: null
      });
      cursor = Math.max(cursor, hit.next || hit.line + 1);
    });
    return {
      lines: lines, map: map
    };
  }
  function buildSourceMapAsync(source, blocks, onProgress) {
    // Large Markdown documents can contain thousands of preview blocks. Building
    // the source map synchronously makes the Webview main thread unresponsive
    // and, in turn, delays registration of the double-click handler. Process the
    // same mapping in small batches and yield to the browser between batches.
    var lines = normalizeSourceText(source).split('\n');
    var map = new Array(blocks.length);
    var cursor = 0, index = 0;
    var cache = prepareSourceLineCache(lines);
    var BATCH = 40;
    return new Promise(function(resolve) {
      function step() {
        var end = Math.min(blocks.length, index + BATCH);
        for (; index < end; index++) {
          var el = blocks[index];
          var hit = findSourceLocationForBlock(el, lines, cursor);
          if ( ! hit) {
            map[index] = null;
            continue;
          }
          map[index] = {
            line: hit.line + 1, column: hit.column || 1, endLine: hit.endLine != null ? hit.endLine + 1: null
          };
          cursor = Math.max(cursor, hit.next || hit.line + 1);
        }
        if (typeof onProgress === 'function') onProgress(index, blocks.length);
        if (index < blocks.length) {
          setTimeout(step, 0);
        } else {
          resolve({
            lines: lines, map: map, cache: cache
          });
        }
      }
      // Give the browser one paint opportunity before starting the first batch.
      setTimeout(step, 0);
    });
  }
  // Match the Markdown table parser: a raw pipe is a column delimiter unless
  // it is escaped or inside a backtick code span. Emphasis/links/parentheses
  // must not swallow table columns, otherwise source-cell mapping diverges from
  // the rendered table (e.g. Item_A | Category#1 | `active_state` | 1,000).
  function splitMarkdownTableCells(line) {
    var text = String(line || '').trim();
    if (text.charAt(0) === '|') text = text.slice(1);
    if (text.charAt(text.length - 1) === '|') {
      var backslashes = 0;
      for (var bi = text.length - 2; bi >= 0 && text.charAt(bi) === '\\'; bi--) backslashes++;
      if (backslashes % 2 === 0) text = text.slice(0, -1);
    }
    var cells = [], buf = '', escaped = false, codeFenceLength = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (escaped) {
        buf += ch;
        escaped = false;
        continue;
      }
      if (ch === '\\') {
        buf += ch;
        escaped = true;
        continue;
      }
      if (ch === '`') {
        var run = 1;
        while (text.charAt(i + run) === '`') run++;
        if (!codeFenceLength) codeFenceLength = run;
        else if (run === codeFenceLength) codeFenceLength = 0;
        buf += text.slice(i, i + run);
        i += run - 1;
        continue;
      }
      if (ch === '|' && !codeFenceLength) {
        cells.push(buf.trim());
        buf = '';
        continue;
      }
      buf += ch;
    }
    cells.push(buf.trim());
    return cells;
  }
  function tableCellSourceText(cell) {
    return normalizeVisibleText(stripMarkdownForMatch(String(cell || '').replace(/\\([|])/g, '$1')));
  }
  function isMarkdownTableLine(line) {
    var cells = splitMarkdownTableCells(line);
    return cells.length >= 2 && /\|/.test(line);
  }
  function isMarkdownTableSeparator(line) {
    var cells = splitMarkdownTableCells(line);
    return cells.length >= 2 && cells.every(function(c) {
      // The renderer expands valid short delimiter cells to three hyphens.
      // Accept the original one/two-hyphen source form for source navigation.
      return /^:?-+:?$/.test(c.replace(/\s/g, ''))
    });
  }
  function markdownTableHeaderCells(table) {
    var header = table && table.tHead && table.tHead.rows[0];
    if ( ! header) return[];
    return Array.prototype.map.call(header.cells, function(cell) {
      var clone = cell.cloneNode(true);
      clone.querySelectorAll('.column-actions,.column-sort,.column-filter,.column-copy,.column-resizer').forEach(function(node) {
        node.remove()
      });
      return tableCellSourceText(clone.textContent || '');
    });
  }
  function findMarkdownTableStart(lines, startLine, headerCells) {
    var start = Math.max(0, startLine || 0);
    for (var i = start; i < lines.length - 1; i++) {
      if ( ! isMarkdownTableLine(lines[i]) || isMarkdownTableSeparator(lines[i])) continue;
      if ( ! isMarkdownTableSeparator(lines[i + 1])) continue;
      var cells = splitMarkdownTableCells(lines[i]);
      if (headerCells.length !== cells.length) continue;
      var same = true;
      for (var c = 0; c < headerCells.length; c++) {
        if (tableCellSourceText(cells[c]) !== headerCells[c]) {
          same = false;
          break
        }
      }
      if (same) return i;
    }
    return - 1;
  }
  function mapTableCellTargets(tableBlock, lines, startLine) {
    var table = tableBlock.querySelector('table');
    if ( ! table) return null;
    var header = table.tHead && table.tHead.rows[0];
    var body = table.tBodies && table.tBodies[0];
    var rows =[];
    if (header) rows.push(header);
    if (body) Array.prototype.forEach.call(body.rows, function(r) {
      rows.push(r)
    });
    if ( ! rows.length) return null;
    // Never locate a table by a generic text search. A common header such as
    // "Name" or "Status" can appear in ordinary prose earlier in a large
    // document and would shift every cell mapping to the wrong source row.
    var headerCells = markdownTableHeaderCells(table);
    var lineIndex = findMarkdownTableStart(lines, startLine, headerCells);
    if (lineIndex < 0) return null;
    var tableStart = lineIndex;
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      if ( ! row.cells.length) continue;
      if (r === 0) {
        // Header row is the line immediately before the separator.
      } else {
        lineIndex++;
        while (lineIndex < lines.length &&( ! isMarkdownTableLine(lines[lineIndex]) || isMarkdownTableSeparator(lines[lineIndex]))) lineIndex++;
      }
      if (lineIndex >= lines.length) break;
      var cells = splitMarkdownTableCells(lines[lineIndex]);
      var used = {
      };
      for (var c = 0; c < row.cells.length; c++) {
        var cell = row.cells[c];
        var wanted = tableCellSourceText(cell.textContent || '');
        var found = - 1;
        for (var sc = 0; sc < cells.length; sc++) {
          if (used[sc]) continue;
          if (tableCellSourceText(cells[sc]) === wanted) {
            found = sc;
            break
          }
        }
        if (found < 0 && c < cells.length) found = c;
        if (found >= 0) {
          used[found] = true;
          var rawLine = lines[lineIndex];
          var col = 1;
          var searchFrom = 0;
          for (var pc = 0; pc <= found; pc++) {
            var part = String(cells[pc] || '').trim();
            if (!part) continue;
            var partPos = rawLine.indexOf(part, searchFrom);
            if (partPos < 0) break;
            if (pc === found) {
              col = partPos + 1;
              break;
            }
            searchFrom = partPos + part.length;
          }
          row.setAttribute('data-source-line', String(lineIndex + 1));
          row.setAttribute('data-source-column', String(col));
          cell.setAttribute('data-source-line', String(lineIndex + 1));
          cell.setAttribute('data-source-column', String(col));
        }
      }
    }
    tableBlock.setAttribute('data-source-line', String(tableStart + 1));
    tableBlock.setAttribute('data-source-column', '1');
    return {
      line: tableStart, next: lineIndex + 1
    };
  }
  function installSourceNavigation(source) {
    if ( ! M.vscode) return Promise.resolve();
    var doc = document.querySelector('.doc');
    if ( ! doc) return Promise.resolve();
    var sourceText = normalizeSourceText(source);
    var lines = sourceText.split('\n');
    var lineCache = prepareSourceLineCache(lines);
    var tableBlocks = Array.prototype.filter.call(doc.querySelectorAll('.md-table-block'), function(el) {
      return ! ! el;
    });
    var resolving = false;
    // Build an eager, collision-safe index for headings. Duplicate titles are
    // resolved by heading level + normalized title + occurrence order.
    var headingSourceIndex = Object.create(null);
    for (var hi = 0; hi < lines.length; hi++) {
      var hm = lines[hi].match(/^\s{0,3}(#{1,10})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/);
      if ( ! hm) continue;
      var hkey = hm[1].length + '\u0000' + normalizeVisibleText(hm[2]);
      if ( ! headingSourceIndex[hkey]) headingSourceIndex[hkey] =[];
      headingSourceIndex[hkey].push(hi + 1);
    }
    var headingSeen = Object.create(null);
    Array.prototype.forEach.call(doc.querySelectorAll('h1,h2,h3,h4,h5,h6'), function(heading) {
      var hlevel = Number(heading.getAttribute('data-heading-level')) || Number(heading.tagName.slice(1));
      var hkey = hlevel + '\u0000' + normalizeVisibleText(heading.textContent || '');
      var hocc = headingSeen[hkey] || 0;
      headingSeen[hkey] = hocc + 1;
      var hmatches = headingSourceIndex[hkey] ||[];
      if (hmatches[hocc]) {
        heading.setAttribute('data-source-line', String(hmatches[hocc]));
        heading.setAttribute('data-source-column', '1');
        heading.setAttribute('data-source-end-line', String(hmatches[hocc]));
      }
    });
    // Code blocks also receive an eager source coordinate. This is especially
    // important for four-space/tab-indented JavaScript/Python blocks because
    // their rendered text no longer contains the Markdown indentation marker.
    // Keep the mapping source-ordered so duplicate first code lines do not jump
    // back to the first occurrence in a large document.
    var codeCursor = 0;
    Array.prototype.forEach.call(doc.querySelectorAll('.code-wrap'), function(codeWrap) {
      var code = codeWrap.querySelector('code');
      var codeLines = String(code ? code.textContent: '').split('\n').filter(function(x) {
        return x.trim()
      });
      if ( ! codeLines.length) return;
      var firstCodeLine = normalizeVisibleText(codeLines[0]);
      var hit = - 1;
      var cache = prepareSourceLineCache(lines);
      var candidates = cache.exact[firstCodeLine] ||[];
      for (var ci = 0; ci < candidates.length; ci++) {
        if (candidates[ci] < codeCursor) continue;
        var candidateLine = String(lines[candidates[ci]] || '');
        // A four-space/tab-indented block must really be an indented Markdown
        // code line, not an unrelated prose line containing the same text.
        if (/^(?:[ \t]{4,})/.test(candidateLine)) {
          hit = candidates[ci];
          break;
        }
        // Fenced code is also valid and its first code line is usually not the fence itself.
        var fenceStart = candidates[ci];
        while (fenceStart >= 0) {
          if (/^\s*(?:`{3,}|~{3,})/.test(String(lines[fenceStart] || ''))) {
            hit = candidates[ci];
            break;
          }
          if (String(lines[fenceStart] || '').trim() === '') {
            fenceStart--;
            continue;
          }
          fenceStart--;
        }
        if (hit >= 0) break;
      }
      if (hit < 0) {
        var near = codeCursor;
        while (near < lines.length) {
          var normalized = cache.normalized[near];
          if (normalized === firstCodeLine && /^(?:[ \t]{4,})/.test(String(lines[near] || ''))) {
            hit = near;
            break;
          }
          near++;
        }
      }
      if (hit >= 0) {
        var start = hit;
        // For an indented code block, walk upward to its first contiguous code
        // line so double-clicking any part of the block opens the block start.
        while (start > codeCursor && /^(?:[ \t]{4,})/.test(String(lines[start - 1] || '')) && String(lines[start - 1]).trim() !== '') start--;
        codeWrap.setAttribute('data-source-line', String(start + 1));
        codeWrap.setAttribute('data-source-column', '1');
        codeWrap.setAttribute('data-source-end-line', String(Math.max(start, hit) + 1));
        codeCursor = Math.max(codeCursor, hit + 1);
      }
    });
    /*
        * Source navigation is intentionally lazy for ordinary Markdown blocks.
        * Building a source map for every paragraph/list item made large documents
        * expensive and, more importantly, delayed the source mapping of tables.
        *
        * Tables are different: table filtering/sorting and cell double-click are
        * core features, so only table blocks are mapped eagerly.  Ordinary
        * headings/paragraphs/lists/code/Mermaid blocks are resolved only when the
        * user double-clicks them.
        */
    function normalizedAnchorForElement(el) {
      if ( ! el) return '';
      if (el.classList.contains('mermaid-block')) return String(el._mermaidSource || '').split('\n').filter(function(x) {
        return x.trim()
      })[0] || '';
      if (el.classList.contains('code-wrap') || el.tagName === 'PRE') {
        var code = el.querySelector('code');
        return String(code ? code.textContent: '').split('\n').filter(function(x) {
          return x.trim()
        })[0] || '';
      }
      if (el.tagName === 'LI') return directListItemText(el, true);
      if (el.tagName === 'BLOCKQUOTE') {
        var firstText = el.querySelector('p');
        return firstText ? firstText.textContent: el.textContent;
      }
      return el.textContent || '';
    }
    function findListItemSourceLine(el, anchor) {
      if (!el || el.tagName !== 'LI') return -1;
      var wanted = normalizeVisibleText(directListItemText(el, true));
      if (!wanted) return -1;

      // Resolve list items against list-item source lines only. The generic
      // occurrence resolver also counts paragraphs/headings with the same
      // visible text, which can select the wrong occurrence when a document
      // contains repeated list labels or nested lists.
      var renderedOccurrence = 0;
      var items = doc.querySelectorAll('li');
      for (var ri = 0; ri < items.length; ri++) {
        var item = items[ri];
        if (normalizeVisibleText(directListItemText(item, true)) !== wanted) continue;
        if (item === el) break;
        renderedOccurrence++;
      }

      var candidates = [];
      for (var i = 0; i < lines.length; i++) {
        var line = String(lines[i] || '');
        // Match unordered and ordered list markers at any valid indentation.
        if (!/^\s*(?:[-+*]\s+|\d+[.)]\s+)/.test(line)) continue;
        if (normalizeVisibleText(stripMarkdownForMatch(line)) === wanted) candidates.push(i);
      }
      return candidates[renderedOccurrence] != null ? candidates[renderedOccurrence] : -1;
    }
    function headingSourceInfo(el, anchor) {
      if ( ! el || ! /^H[1-6]$/.test(el.tagName)) return null;
      var level = Number(el.getAttribute('data-heading-level')) || Number(el.tagName.slice(1));
      var wanted = normalizeVisibleText(anchor);
      if ( ! wanted) return null;
      var same = 0;
      var headings = doc.querySelectorAll('h1,h2,h3,h4,h5,h6');
      for (var i = 0; i < headings.length; i++) {
        var cur = headings[i];
        var curLevel = Number(cur.getAttribute('data-heading-level')) || Number(cur.tagName.slice(1));
        if (curLevel !== level) continue;
        if (normalizeVisibleText(cur.textContent || '') !== wanted) continue;
        if (cur === el) return {
          level: level, occurrence: same
        };
        same++;
      }
      return null;
    }
    function findHeadingSourceLine(el, anchor) {
      var info = headingSourceInfo(el, anchor);
      if ( ! info) return -1;
      var seen = 0;
      var wanted = normalizeVisibleText(anchor);
      for (var i = 0; i < lines.length; i++) {
        var line = String(lines[i] || '');
        var m = line.match(/^\s{0,3}(#{1,10})[ \t]+(.+?)(?:[ \t]+#+[ \t]*)?$/);
        if (m && m[1].length === info.level) {
          if (normalizeVisibleText(m[2]) !== wanted) continue;
          if (seen === info.occurrence) return i;
          seen++;
          continue;
        }
        if (info.level <= 2 && i + 1 < lines.length && line.trim() && /^(?: {0,3}=+| {0,3}-+)[ \t]*$/.test(String(lines[i + 1] || ''))) {
          var setextLevel = String(lines[i + 1]).trim().charAt(0) === '=' ? 1 : 2;
          if (setextLevel !== info.level) continue;
          if (normalizeVisibleText(line.trim()) !== wanted) continue;
          if (seen === info.occurrence) return i;
          seen++;
        }
      }
      return -1;
    }

    function sourceOccurrenceForElement(el, anchor) {
      var wanted = normalizeVisibleText(anchor);
      if ( ! wanted) return 0;
      var count = 0;
      var candidates = doc.querySelectorAll('h1,h2,h3,h4,h5,h6,p,blockquote,li,pre,.code-wrap,.mermaid-block,.mv-mermaid-placeholder');
      for (var i = 0; i < candidates.length; i++) {
        var cur = candidates[i];
        if (cur === el) break;
        if (/^H[1-6]$/.test(cur.tagName)) continue;
        if (cur.tagName === 'PRE' && cur.parentElement && cur.parentElement.classList.contains('code-wrap')) continue;
        if (normalizeVisibleText(normalizedAnchorForElement(cur)) === wanted) count++;
      }
      return count;
    }
    function resolveElement(el) {
      if ( ! el) return null;
      var existing = Number(el.getAttribute('data-source-line')) || 0;
      if (existing) return {
        line: existing, column: Number(el.getAttribute('data-source-column')) || 1, endLine: Number(el.getAttribute('data-source-end-line')) || existing
      };
      var anchor = normalizedAnchorForElement(el);
      if ( ! anchor) return null;
      var wanted = normalizeVisibleText(anchor);
      var lineIndex = findHeadingSourceLine(el, anchor);
      if (lineIndex < 0 && el.tagName === 'LI') {
        lineIndex = findListItemSourceLine(el, anchor);
      }
      if (lineIndex < 0) {
        var occurrence = sourceOccurrenceForElement(el, anchor);
        var exact = lineCache.exact[wanted] ||[];
        lineIndex = exact.length ?(exact[Math.min(occurrence, exact.length - 1)] != null ? exact[Math.min(occurrence, exact.length - 1)]: - 1): - 1;
      }
      // For headings, a failed heading-specific lookup must not fall back to a
      // generic text search. Generic matching can jump to the first identical
      // title elsewhere in a long document.
      if (lineIndex < 0 && /^H[1-6]$/.test(el.tagName)) return null;
      if (lineIndex < 0) {
        lineIndex = findLineContaining(lines, anchor, 0);
      }
      if (lineIndex < 0) return null;
      var hit = findSourceLocationForBlock(el, lines, lineIndex);
      if ( ! hit) hit = {
        line: lineIndex, column: 1, next: lineIndex + 1, endLine: lineIndex
      };
      var result = {
        line: hit.line + 1, column: hit.column || 1, endLine: hit.endLine != null ? hit.endLine + 1: null
      };
      el.setAttribute('data-source-line', String(result.line));
      el.setAttribute('data-source-column', String(result.column));
      if (result.endLine != null) el.setAttribute('data-source-end-line', String(result.endLine));
      return result;
    }
    doc.ondblclick = function(e) {
      var tableCell = e.target.closest && e.target.closest('.md-table-block td,.md-table-block th');
      if (tableCell) {
        if (e.target.closest('button,input,textarea,select,.table-resize-handle,.table-right-resizer,.column-resizer')) return;
      } else if (e.target.closest('button,input,textarea,select,a,.table-resize-handle,.table-right-resizer')) {
        return;
      }
      var el = tableCell || e.target.closest('[data-source-line]');
      if ( ! el) {
        el = e.target.closest('h1,h2,h3,h4,h5,h6,p,blockquote,li,pre,.code-wrap,.mermaid-block,.mv-mermaid-placeholder');
      }
      if ( ! el || resolving) return;
      /*
            * Table cells already have exact source coordinates. Never replace that
            * mapping with the generic lazy resolver.
            */
      var inTable = ! ! el.closest('.md-table-block');
      var line = Number(el.getAttribute('data-source-line')) || 0;
      var column = Number(el.getAttribute('data-source-column')) || 1;
      // A table row keeps its source coordinate even after sorting/filtering.
      // Use that row-level mapping as a recovery path if a cell attribute was
      // lost by a DOM operation. This path is intentionally table-only so the
      // ordinary lazy resolver is not reintroduced for large documents.
      if (inTable && ! line) {
        var mappedRow = el.closest('tr');
        if (mappedRow) {
          line = Number(mappedRow.getAttribute('data-source-line')) || 0;
          column = Number(el.getAttribute('data-source-column')) || Number(mappedRow.getAttribute('data-source-column')) || 1;
        }
      }
      if ( ! line) {
        resolving = true;
        var oldTitle = document.title;
        try {
          document.body.classList.add('source-resolving');
          var result = resolveElement(el);
          if ( ! result) {
            M.notify && M.notify('Markdownの位置を特定できませんでした');
            return;
          }
          line = result.line;
          column = result.column || 1;
        } catch (err) {
          try {
            console.warn('Markdown source navigation failed:', err);
          } catch (ignore) {
          }
          M.notify && M.notify('Markdownの位置を特定できませんでした');
          return;
        } finally {
          resolving = false;
          document.body.classList.remove('source-resolving');
          document.title = oldTitle;
        }
      }
      if ( ! inTable) {
        var endLine = Number(el.getAttribute('data-source-end-line')) || line;
        if (endLine > line) {
          var brCount = 0, range = null;
          try {
            if (document.caretRangeFromPoint) range = document.caretRangeFromPoint(e.clientX, e.clientY);
            else if (document.caretPositionFromPoint) {
              var cp = document.caretPositionFromPoint(e.clientX, e.clientY);
              if (cp) {
                range = document.createRange();
                range.setStart(cp.offsetNode, cp.offset);
                range.collapse(true);
              }
            }
          } catch (ignore2) {
          }
          if (range && el.contains(range.startContainer)) {
            var walker = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
            var node;
            while ((node = walker.nextNode())) {
              if (node === range.startContainer) break;
              if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') brCount++;
            }
            if (range.startContainer.nodeType === Node.ELEMENT_NODE) {
              var child = range.startContainer.childNodes[range.startOffset - 1];
              if (child && child.nodeType === Node.ELEMENT_NODE && child.tagName === 'BR') brCount++;
            }
          } else {
            var brs = el.querySelectorAll('br');
            for (var bi = 0; bi < brs.length; bi++) if (brs[bi].getBoundingClientRect().top < e.clientY) brCount++;
          }
          line = Math.min(endLine, line + brCount);
        }
      }
      if (line > 0) M.vscode.postMessage({
        type: 'openSource', line: line, column: column
      });
    };
    /*
        * Eagerly map only tables. Keep the source cursor between tables so repeated
        * header text still resolves to the correct table occurrence.
        */
    var tableCursor = 0;
    for (var ti = 0; ti < tableBlocks.length; ti++) {
      var tableBlock = tableBlocks[ti];
      var tableHit = mapTableCellTargets(tableBlock, lines, tableCursor);
      if ( ! tableHit) continue;
      tableCursor = Math.max(tableCursor, tableHit.next || tableHit.line + 1);
    }
    return Promise.resolve();
  }
  function capturePreviewState(doc) {
    var hasRenderedContent = ! !(doc && doc.querySelector('.md-table-block,.mermaid-block,.code-wrap,h1,h2,h3,h4,h5,h6,p,ul,ol,blockquote'));
    if ( ! hasRenderedContent) return null;
    return {
      scrollX: window.scrollX || 0, scrollY: window.scrollY || 0, tableStates: M.captureTableStates ? M.captureTableStates(doc): [], codeStates: Array.prototype.map.call(doc.querySelectorAll('.code-wrap'), function(w) {
        return {
          wrap: w.classList.contains('wrap-lines'), collapsed: w.classList.contains('is-collapsed'), sig: codeBlockSignature(w)
        }
      }), sidebarOpen: M.settings.tocOpen === true
    };
  }
  var previewRenderComplete = false;
  var previewReadyTimer = 0;
  var previewResizeObserver = null;
  var PREVIEW_MIN_WIDTH = 1; // Narrow editor groups must still reveal the preview.
  function showLoadingOverlay() {
    var loading = document.querySelector('.loading');
    if ( ! loading) {
      loading = document.createElement('div');
      loading.className = 'loading';
      loading.setAttribute('role', 'status');
      loading.setAttribute('aria-live', 'polite');
      loading.innerHTML = '<div class="loading-card" aria-hidden="true"><span class="loading-dots"><span></span><span></span><span></span></span></div>';
      document.body.appendChild(loading);
    }
    loading.hidden = false;
    loading.setAttribute('aria-hidden', 'false');
    document.body.classList.add('mv-rendering');
    document.body.classList.remove('mv-preview-ready');
    return loading;
  }
  function getPreviewWidth() {
    var root = document.documentElement;
    var body = document.body;
    return Math.max(root ? root.clientWidth: 0, body ? body.clientWidth: 0, window.innerWidth || 0);
  }
  function stopPreviewReadyWait() {
    if (previewReadyTimer) {
      clearTimeout(previewReadyTimer);
      previewReadyTimer = 0;
    }
  }
  function activatePreviewWhenSized() {
    if ( ! M.vscode || ! previewRenderComplete || document.visibilityState === 'hidden') return;
    stopPreviewReadyWait();
    if (getPreviewWidth() < PREVIEW_MIN_WIDTH) {
      document.body.classList.remove('mv-preview-ready');
      previewReadyTimer = setTimeout(activatePreviewWhenSized, 80);
      return;
    }
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        if ( ! M.vscode || ! previewRenderComplete || document.visibilityState === 'hidden') return;
        if (getPreviewWidth() < PREVIEW_MIN_WIDTH) {
          activatePreviewWhenSized();
          return;
        }
        document.body.classList.remove('mv-preview-boot');
        document.body.classList.add('mv-preview-ready');
        var loading = document.querySelector('.loading');
        if (loading) {
          loading.hidden = true;
          loading.setAttribute('aria-hidden', 'true');
        }
        document.body.classList.remove('mv-rendering');
      });
    });
  }
  function markPreviewRenderComplete() {
    previewRenderComplete = true;
    activatePreviewWhenSized();
  }
  function hideLoadingOverlay() {
    markPreviewRenderComplete();
  }
  function beginPreviewActivation() {
    if ( ! M.vscode) return;
    previewRenderComplete = false;
    stopPreviewReadyWait();
    document.body.classList.remove('mv-preview-ready');
    showLoadingOverlay();
  }
  function installPreviewResizeObserver() {
    if ( ! M.vscode || previewResizeObserver || typeof ResizeObserver === 'undefined') return;
    previewResizeObserver = new ResizeObserver(function() {
      if (previewRenderComplete) activatePreviewWhenSized();
    });
    previewResizeObserver.observe(document.documentElement);
  }
  function codeBlockSignature(w) {
    var code = w.querySelector('code');
    var text = code ? code.textContent : '';
    return String(text || '').split('\n')[0].slice(0, 80);
  }
  function restorePreviewState(doc, state) {
    if ( ! state) return;
    if (M.restoreTableStates) M.restoreTableStates(doc, state.tableStates ||[]);
    var codeStatePool = (state.codeStates || []).slice();
    Array.prototype.forEach.call(doc.querySelectorAll('.code-wrap'), function(w) {
      var sig = codeBlockSignature(w);
      var poolIndex = -1;
      for (var k = 0; k < codeStatePool.length; k++) {
        if (codeStatePool[k] && codeStatePool[k].sig === sig) { poolIndex = k; break; }
      }
      if (poolIndex < 0) return;
      var st = codeStatePool.splice(poolIndex, 1)[0];
      w.classList.toggle('wrap-lines', ! ! st.wrap);
      w.classList.toggle('is-collapsed', ! ! st.collapsed);
      var b = w.querySelector('.code-wrap-toggle');
      if (b) b.setAttribute('aria-pressed', String( ! ! st.wrap));
      var c = w.querySelector('.code-collapse');
      if (c) {
        c.setAttribute('aria-expanded', String( ! st.collapsed));
        c.textContent = st.collapsed ? M.t('codeExpand'): M.t('codeCollapse')
      }
    });
    var w = document.querySelector('.workspace');
    if (w) {
      w.classList.toggle('sidebar-collapsed', state.sidebarOpen !== true);
      M.updateSidebarButton();
    }
    var restoreScroll = function() {
      window.scrollTo(state.scrollX || 0, state.scrollY || 0)
    };
    requestAnimationFrame(restoreScroll);
    setTimeout(restoreScroll, 60);
    setTimeout(restoreScroll, 180);
  }
  function installDocumentLinkNavigation(doc) {
    if (!doc || doc.dataset.linkNavigationInstalled === 'true') return;
    doc.dataset.linkNavigationInstalled = 'true';
    doc.addEventListener('click', function(event) {
      var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
      if (!link || !doc.contains(link)) return;
      var href = link.getAttribute('href') || '';
      if (href.charAt(0) === '#') {
        var id;
        try { id = decodeURIComponent(href.slice(1)); } catch (_) { id = href.slice(1); }
        var target = id ? document.getElementById(id) : null;
        if (!target || !doc.contains(target)) return;
        event.preventDefault();
        // Ensure anchors inside collapsed accordions can be measured and shown.
        var containingDetails = target.closest && target.closest('details');
        if (containingDetails) containingDetails.open = true;

        // Resolve the visual destination from the rendered DOM, not from the
        // anchor's parent wrapper. Markdown parsing can introduce empty <p>
        // elements between an empty anchor and its heading.
        var summary = target.closest && target.closest('summary');
        var heading = target.closest && target.closest('h1, h2, h3, h4, h5, h6');
        var anchorElement = target.tagName && target.tagName.toLowerCase() === 'a' ? target : null;
        var detailsRoot = target.closest && target.closest('details');

        function isEmptyAnchorWrapper(element) {
          if (!element || !element.tagName) return false;
          var tag = element.tagName.toLowerCase();
          if (tag === 'a') return !((element.textContent || '').trim());
          if (!/^(p|div|span)$/.test(tag)) return false;
          return !((element.textContent || '').trim()) &&
            !element.querySelector('img, video, audio, input, table, pre, ul, ol, details, blockquote');
        }
        function nextMeaningfulElement(element) {
          // Walk forward in rendered document order, skipping only empty
          // parser wrappers. Never cross an accordion or summary boundary.
          var node = element;
          while (node && node !== doc) {
            if (node.nextElementSibling) {
              node = node.nextElementSibling;
            } else {
              var parent = node.parentElement;
              if (!parent || parent === doc || parent.tagName.toLowerCase() === 'summary') return null;
              if (parent.tagName.toLowerCase() === 'details' && node !== parent.querySelector('summary')) return null;
              node = parent;
              continue;
            }
            if (node.tagName && /^(summary|details)$/.test(node.tagName.toLowerCase())) return null;
            if (/^H[1-6]$/.test(node.tagName || '')) return node;
            if (isEmptyAnchorWrapper(node)) continue;
            return null;
          }
          return null;
        }
        if (!summary && !heading && anchorElement) {
          heading = nextMeaningfulElement(anchorElement);
        }

        // An empty anchor may be placed immediately before a <details>
        // block (rather than inside it). In that layout the anchor has no
        // visible box and is outside the details subtree, so neither the
        // summary lookup above nor the details-body fallback can find the
        // visible destination. Walk forward through only empty Markdown
        // wrappers and use the following details' summary as the destination.
        function nextDetailsSummary(element) {
          var node = element;
          while (node && node !== doc) {
            if (node.nextElementSibling) {
              node = node.nextElementSibling;
            } else {
              var parent = node.parentElement;
              if (!parent || parent === doc || parent.tagName.toLowerCase() === 'details' ||
                  parent.tagName.toLowerCase() === 'summary') return null;
              node = parent;
              continue;
            }
            if (node.tagName && node.tagName.toLowerCase() === 'details') {
              return node.querySelector(':scope > summary');
            }
            if (isEmptyAnchorWrapper(node)) continue;
            return null;
          }
          return null;
        }
        if (!summary && !heading && anchorElement) {
          summary = nextDetailsSummary(anchorElement);
        }

        // An anchor immediately after </summary> on the same source line is
        // rendered as the first node of the details body. In that specific
        // case the visible destination is the summary, not the empty anchor.
        if (!summary && detailsRoot && anchorElement) {
          var body = detailsRoot.querySelector('.md-details-content') || detailsRoot;
          var preceding = anchorElement;
          var firstBodyTarget = true;
          while (preceding && preceding !== body) {
            if (preceding.previousElementSibling) {
              preceding = preceding.previousElementSibling;
              if (!isEmptyAnchorWrapper(preceding)) { firstBodyTarget = false; break; }
            } else {
              preceding = preceding.parentElement;
            }
          }
          if (firstBodyTarget && body.contains(anchorElement)) {
            var summaryElement = detailsRoot.querySelector(':scope > summary');
            if (summaryElement) summary = summaryElement;
          }
        }

        // Highlight a visible destination. Empty anchors themselves have no
        // visible area, so prefer their associated heading/summary/container.
        var destination = summary || heading ||
          (target.closest && target.closest('p, li, blockquote, td, th')) || target;

        var getObscuredTop = function() {
          var bottom = 0;
          var topbar = document.querySelector('.topbar');
          if (topbar) {
            var topbarStyle = window.getComputedStyle(topbar);
            var topbarRect = topbar.getBoundingClientRect();
            if (topbarStyle.position === 'fixed' && topbarStyle.display !== 'none' && topbarStyle.visibility !== 'hidden') {
              bottom = Math.max(bottom, topbarRect.bottom);
            }
          }
          var toolbar = document.querySelector('.reading-toolbar');
          if (toolbar) {
            var toolbarStyle = window.getComputedStyle(toolbar);
            var toolbarRect = toolbar.getBoundingClientRect();
            if (toolbarStyle.display !== 'none' && toolbarStyle.visibility !== 'hidden') {
              // The current stylesheet overrides .reading-toolbar to
              // position: fixed. Handle both fixed and sticky layouts; the
              // previous sticky-only check ignored the actual fixed toolbar,
              // allowing anchor targets to land underneath it.
              if (toolbarStyle.position === 'fixed' ||
                  (toolbarStyle.position === 'sticky' && toolbarRect.top <= bottom + 2)) {
                bottom = Math.max(bottom, toolbarRect.bottom);
              }
            }
          }
          return bottom;
        };
        // Opening <details> can change layout. Measure only after the browser
        // has applied that layout, then make one position-based scroll. Do not
        // use scrollIntoView/scroll-margin here: the fixed topbar and sticky
        // toolbar are both part of the occlusion calculation.
        requestAnimationFrame(function() {
          var destinationRect = destination.getBoundingClientRect();
          var obscuredTop = getObscuredTop();
          var gap = 16;
          var targetScrollTop = window.scrollY + destinationRect.top - obscuredTop - gap;
          window.scrollTo({ top: Math.max(0, targetScrollTop), behavior: 'auto' });

          // Highlight the same visible element that was used for positioning.
          destination.classList.remove('anchor-target-highlight');
          void destination.offsetWidth;
          destination.classList.add('anchor-target-highlight');
          if (destination._anchorHighlightTimer) clearTimeout(destination._anchorHighlightTimer);
          destination._anchorHighlightTimer = setTimeout(function() {
            destination.classList.remove('anchor-target-highlight');
            destination._anchorHighlightTimer = null;
          }, 1800);
        });
        return;
      }
      if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
        event.preventDefault();
        if (M.vscode) M.vscode.postMessage({ type: 'openExternal', url: href });
        else window.open(href, '_blank', 'noopener,noreferrer');
        return;
      }
      // Resolve local Markdown / file links through the extension host so they
      // open relative to the current document instead of doing nothing in the
      // Webview. Keep in-page fragments handled above.
      if (M.vscode && href && !/^\s*(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) {
        event.preventDefault();
        M.vscode.postMessage({ type: 'openRelativeLink', href: href });
      }
    });
  }
  function disposeRenderedObservers(doc) {
    if (M.disposeTableObservers) M.disposeTableObservers(doc);
    if (M.disposeMermaidObservers) M.disposeMermaidObservers(doc);
    if (M.disposeTocObserver) M.disposeTocObserver();
  }
  var renderSequence = 0;
  var activeRender = Promise.resolve();
  var renderedDocumentUri = null;
  var remoteImageRequests = {};
  var remoteImageSeq = 0;
  // Blocked remote images carry their original URL in the title (set by the
  // host). Clicking one asks the host to fetch just that image; the reply
  // swaps in a data URI, so the global policy and CSP stay unchanged.
  function wireBlockedRemoteImages(doc) {
    if (!M.vscode) return;
    doc.querySelectorAll('img').forEach(function(img) {
      var src = img.getAttribute('src') || '';
      var title = img.getAttribute('title') || '';
      if (src.indexOf('data:image/svg+xml') !== 0) return;
      if (!/^(?:https?:)?\/\//i.test(title)) return;
      img.classList.add('mw-blocked-remote');
      img.setAttribute('data-mw-remote-url', title);
      img.title = M.t('remoteImageClickToLoad') + ' — ' + title;
      img.onclick = function(e) {
        if (e) { e.stopPropagation(); e.preventDefault(); }
        if (img.classList.contains('mw-remote-loading')) return;
        var url = img.getAttribute('data-mw-remote-url');
        if (!url) return;
        var id = 'remote-' + (++remoteImageSeq);
        remoteImageRequests[id] = { img: img, url: url };
        img.classList.add('mw-remote-loading');
        M.vscode.postMessage({ type: 'loadRemoteImage', requestId: id, url: url });
      };
    });
  }
  async function loadText(text, name, documentUri) {
    if (M.vscode) beginPreviewActivation();
    var request = ++renderSequence;
    activeRender = activeRender.catch (function() {
    }).then(async function() {
      if (request !== renderSequence) return;
      if ( ! String(text || '').trim()) {
        var emptyDoc = document.querySelector('.doc');
        if (emptyDoc) {
          disposeRenderedObservers(emptyDoc);
          emptyDoc.innerHTML = '<div class="empty"><div class="empty-card"><p>' + M.t('empty') + '</p></div></div>';
        }
        if (emptyDoc && M.buildToc) M.buildToc(emptyDoc);
        if (M.closeSearch) M.closeSearch();
        var emptyFn = document.querySelector('.filename');
        if (emptyFn) emptyFn.textContent = name;
        var emptyStatus = document.getElementById('status');
        if (emptyStatus) emptyStatus.textContent = M.t('characters').replace('{n}', '0');
        renderedDocumentUri = documentUri || null;
        if (M.vscode) { M.vscode.setState({ uri: renderedDocumentUri }); hideLoadingOverlay(); }
        return;
      }
      var main = document.querySelector('.main'), doc = document.querySelector('.doc');
      if ( ! main || ! doc) return;
      var isSameDocument = ! !(documentUri && renderedDocumentUri && documentUri === renderedDocumentUri);
      var previewState = isSameDocument ? capturePreviewState(doc): null;
      main.setAttribute('aria-busy', 'true');
      showLoadingOverlay();
      try {
        // Let the persistent full-screen curtain paint before the expensive
        // Markdown/TOC/table work begins.
        await new Promise(function(resolve) {
          if (window.requestAnimationFrame) {
            requestAnimationFrame(function() {
              requestAnimationFrame(resolve);
            });
          } else setTimeout(resolve, 32);
        });
        if (request !== renderSequence) return;
        disposeRenderedObservers(doc);
        doc.innerHTML = M.renderMarkdown(text);
        installDocumentLinkNavigation(doc);
        // Install double-click source navigation before the expensive table
        // initialization so it works even while a large document is still
        // being enhanced.
        installSourceNavigation(text);
        if (M.enhanceCodeBlocks) M.enhanceCodeBlocks(doc);
        document.querySelector('.filename').textContent = name;
        document.getElementById('status').textContent = M.t('characters').replace('{n}', text.length.toLocaleString());
        M.buildToc(doc);
        // The document is readable and navigable now; table initialization
        // continues in time-boxed slices without blocking interaction.
        main.setAttribute('aria-busy', 'false');
        hideLoadingOverlay();
        await M.initTables(doc, function() {
          return request === renderSequence;
        });
        if (request !== renderSequence) return;
        restorePreviewState(doc, previewState);
        if (request !== renderSequence) return;
        await M.renderMermaid(doc);
        if (request !== renderSequence) return;
        M.refreshText();
        wireBlockedRemoteImages(doc);
        document.querySelectorAll('.code-copy').forEach(function(b) {
          b.onclick = function() {
            M.copy(this.closest('.code-wrap').querySelector('code').textContent, M.t('codeCopied'))
          }
        });
        document.querySelectorAll('.code-wrap-toggle').forEach(function(b) {
          b.onclick = function() {
            var w = this.closest('.code-wrap');
            w.classList.toggle('wrap-lines');
            this.setAttribute('aria-pressed', w.classList.contains('wrap-lines'))
          }
        });
        document.querySelectorAll('.code-collapse').forEach(function(b) {
          b.onclick = function() {
            var w = this.closest('.code-wrap');
            w.classList.toggle('is-collapsed');
            this.setAttribute('aria-expanded', String( ! w.classList.contains('is-collapsed')));
            this.textContent = w.classList.contains('is-collapsed') ? M.t('codeExpand') : M.t('codeCollapse');
          }
        });
        if ( ! previewState) window.scrollTo(0, 0);
        renderedDocumentUri = documentUri || null;
      } catch (e) {
        if (request === renderSequence) {
          // Render exception details as text, not HTML. Error messages may contain
          // strings originating in document content or third-party renderers.
          var errorCard = document.createElement('div');
          errorCard.className = 'empty-card';
          var errorHeading = document.createElement('h2');
          errorHeading.textContent = M.t('renderError');
          var errorDetail = document.createElement('p');
          errorDetail.textContent = String(e && e.message || e || 'Unknown error');
          errorCard.appendChild(errorHeading);
          errorCard.appendChild(errorDetail);
          doc.replaceChildren(errorCard);
          M.notify(M.t('failed'));
        }
      } finally {
        if (request === renderSequence) {
          hideLoadingOverlay();
          main.setAttribute('aria-busy', 'false');
        }
      }
    });
    return activeRender;
  }
  var HOST_KEYS = { theme: 'theme', fontSize: 'fontSize', lineHeight: 'lineHeight', docWidth: 'docWidth', language: 'language', allowRemoteImages: 'allowRemoteImages' };
  var lastHostSettings = {};
  var hostSettingsReady = false;
  function applyHostSettings(settings) {
    hostSettingsReady = true;
    Object.keys(HOST_KEYS).forEach(function(k) {
      var hostKey = HOST_KEYS[k];
      if (settings[hostKey] !== undefined) { M.settings[k] = settings[hostKey]; lastHostSettings[k] = settings[hostKey]; }
    });
    if (settings.workspaceTrusted !== undefined) M.settings.workspaceTrusted = !!settings.workspaceTrusted;
    // Normalize: host values are clamped/allow-listed again here so the
    // settings modal only ever interpolates well-typed, in-range values.
    if (['system', 'light', 'dark', 'high-contrast'].indexOf(M.settings.theme) < 0) M.settings.theme = 'dark';
    M.settings.fontSize = Math.max(12, Math.min(24, Math.round(Number(M.settings.fontSize) || 16)));
    M.settings.lineHeight = Math.max(1.2, Math.min(2.5, Number(M.settings.lineHeight) || 1.85));
    M.settings.docWidth = Math.max(520, Math.min(1400, Math.round(Number(M.settings.docWidth) || 1000)));
    if (M.settings.language !== 'ja' && M.settings.language !== 'en') M.settings.language = 'ja';
    M.settings.allowRemoteImages = !!M.settings.allowRemoteImages;
    try { localStorage.setItem('markdown-viewer-settings-v5', JSON.stringify(M.settings)); } catch (ignore) {}
    M.applySettings(); M.refreshText(); M.updateSidebarButton();
    if (M.redrawMermaid) M.redrawMermaid();
  }
  M.onSettingsChanged = function(settings) {
    if (!hostSettingsReady) return;
    Object.keys(HOST_KEYS).forEach(function(k) {
      if (settings[k] !== lastHostSettings[k]) {
        lastHostSettings[k] = settings[k];
        M.vscode.postMessage({ type: 'updateSetting', key: k, value: settings[k] });
      }
    });
  };
  M.exportCsv = function(csvText, suggestedName) {
    if (M.vscode) { M.vscode.postMessage({ type: 'exportCsv', csv: csvText, name: suggestedName }); return; }
    try {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['\uFEFF' + csvText], { type: 'text/csv;charset=utf-8' }));
      a.download = suggestedName || 'table.csv'; a.click();
      setTimeout(function() { URL.revokeObjectURL(a.href); }, 30000);
      M.notify(M.t('csvSaved'));
    } catch (e) { M.notify(M.t('csvSaveFailed')); }
  };
  M.loadText = loadText;
  shell();
  M.refreshText();
  if (M.vscode) {
    // The loading curtain is persistent in the DOM. Keeping it hidden/showing it
    // with the Webview's own visibility lifecycle avoids a race where the retained
    // old document gets one paint before a newly-created overlay can cover it.
    document.addEventListener('visibilitychange', function() {
      if (document.visibilityState === 'hidden') {
        stopPreviewReadyWait();
        previewRenderComplete = false;
        document.body.classList.remove('mv-preview-ready');
        showLoadingOverlay();
      } else {
        beginPreviewActivation();
        M.vscode.postMessage({
          type: 'viewActivated'
        });
      }
    });
    window.addEventListener('message', function(e) {
      var msg = e.data || {
      };
      if (msg.type === 'prepareRender') {
        showLoadingOverlay();
        // Acknowledge only after the curtain has been applied. The extension
        // waits for this acknowledgement before switching to the Markdown
        // source tab, so the retained preview can never paint uncovered first.
        if (M.vscode) M.vscode.postMessage({
          type: 'renderPrepared', requestId: msg.requestId
        });
        return;
      }
      if (msg.type === 'settings') { applyHostSettings(msg.settings || {}); return; }
      if (msg.type === 'remoteImageResult') {
        var remoteReq = remoteImageRequests[msg.requestId];
        delete remoteImageRequests[msg.requestId];
        if (remoteReq) {
          var remoteImg = remoteReq.img;
          // A re-render may have replaced the element while the host was
          // fetching; retarget the same URL in the current document.
          if (!remoteImg || !remoteImg.isConnected) {
            remoteImg = null;
            document.querySelectorAll('img.mw-blocked-remote').forEach(function(candidate) {
              if (!remoteImg && candidate.getAttribute('data-mw-remote-url') === remoteReq.url) remoteImg = candidate;
            });
          }
          if (remoteImg) {
            remoteImg.classList.remove('mw-remote-loading');
            if (msg.ok && msg.dataUri) {
              remoteImg.src = msg.dataUri;
              remoteImg.classList.remove('mw-blocked-remote');
              remoteImg.removeAttribute('data-mw-remote-url');
              remoteImg.onclick = null;
              remoteImg.title = remoteImg.getAttribute('alt') || '';
            } else {
              M.notify(M.t('remoteImageLoadFailed') + (msg.reason ? ' (' + msg.reason + ')' : ''));
            }
          }
        }
        return;
      }
      if (msg.type === 'exportCsvResult') {
        M.notify(msg.ok ? M.t('csvSaved') : (msg.cancelled ? M.t('csvExportCancelled') : M.t('csvSaveFailed')));
        return;
      }
      if (msg.type === 'renderReady') {
        hideLoadingOverlay();
        return;
      }
      if (msg.type === 'document') loadText(msg.text || '', msg.name || 'Markdown', msg.uri || null);
    });
    installPreviewResizeObserver();
    showLoadingOverlay();
    M.vscode.postMessage({
      type: 'ready'
    });
  } else {
    var fi = document.getElementById('file-input');
    if (fi) fi.addEventListener('change', async function() {
      try {
        var f = await M.readFile(this.files[0]);
        await loadText(f.text, f.name)
      } catch (e) {
        M.notify(e.message || 'ファイル読み込み失敗')
      }
      this.value = '';
    });
    var overlay = document.getElementById('drop-overlay');
    if (overlay) {
      ['dragenter', 'dragover'].forEach(function(x) {
        document.addEventListener(x, function(e) {
          e.preventDefault();
          overlay.hidden = false
        })
      });
      ['dragleave', 'drop'].forEach(function(x) {
        document.addEventListener(x, function(e) {
          e.preventDefault();
          if (x === 'drop') {
            overlay.hidden = true;
            var f = e.dataTransfer.files[0];
            M.readFile(f).then(function(v) {
              loadText(v.text, v.name)
            }).catch (function(err) {
              M.notify(err.message || '不正なファイルです')
            })
          } else if ( ! e.relatedTarget) overlay.hidden = true
        })
      });
    }
  }
})(window.MarkdownViewer);
