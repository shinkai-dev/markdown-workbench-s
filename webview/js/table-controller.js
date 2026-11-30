window.MarkdownViewer = window.MarkdownViewer || {
};
(function(M) {
  function cleanCellText(cell) {
    var clone = cell.cloneNode(true);
    clone.querySelectorAll('.column-actions,.column-sort,.column-filter,.column-copy,.column-resizer').forEach(function(el) {
      el.remove()
    });
    // innerText is unreliable on detached clones (it may collapse or omit
    // line breaks). Walk the clone explicitly so <br> and block cells export
    // with deterministic newlines in both copy and CSV.
    function collect(node) {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      var tag = node.tagName.toLowerCase();
      if (tag === 'br') return '\n';
      var block = /^(address|article|blockquote|div|dl|dt|dd|fieldset|figcaption|figure|footer|form|h[1-6]|header|li|main|ol|p|pre|section|table|tr|ul)$/.test(tag);
      var value = Array.from(node.childNodes).map(collect).join('');
      if (block && value && !/\n$/.test(value)) value += '\n';
      return value;
    }
    return collect(clone).replace(/\u00a0/g, ' ').replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function rowsForExport(tbody) {
    return Array.from(tbody.rows).filter(function(r) {
      return ! r.hidden
    })
  }
  function tableTSV(table) {
    var rows =[];
    if (table.tHead && table.tHead.rows[0]) rows.push(table.tHead.rows[0]);
    if (table.tBodies[0]) rows = rows.concat(rowsForExport(table.tBodies[0]));
    return rows.map(function(r) {
      return Array.from(r.cells).map(cleanCellText).join('\t')
    }).join('\n');
  }
  function columnTSV(table, index) {
    var tbody = table.tBodies[0];
    var head = table.tHead && table.tHead.rows[0] && table.tHead.rows[0].cells[index];
    var values =[];
    if (head) values.push(cleanCellText(head));
    rowsForExport(tbody).forEach(function(r) {
      if (r.cells[index]) values.push(cleanCellText(r.cells[index]))
    });
    return values.join('\n');
  }
  function csv(table) {
    var rows =[];
    if (table.tHead && table.tHead.rows[0]) rows.push(table.tHead.rows[0]);
    if (table.tBodies[0]) rows = rows.concat(rowsForExport(table.tBodies[0]));
    return rows.map(function(r) {
      return Array.from(r.cells).map(function(c) {
        return '"' + cleanCellText(c).replace(/"/g, '""') + '"'
      }).join(',')
    }).join('\r\n')
  }
  function numericValue(v) {
    var s = String(v || '').trim().replace(/,/g, '').replace(/%$/, '');
    if ( ! s) return null;
    if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) {
      var n = Number(s);
      return Number.isFinite(n) ? n: null
    }
    return null
  }
  function compareValues(a, b) {
    var na = numericValue(a), nb = numericValue(b);
    if (na !== null && nb !== null) return na - nb;
    if (na !== null && nb === null) return - 1;
    if (na === null && nb !== null) return 1;
    return String(a || '').localeCompare(String(b || ''), 'ja', {
      numeric: true, sensitivity: 'base'
    })
  }
  function serializeTableState(block, filters, sortState, cols, scroll) {
    var widths = cols.map(function(c) {
      var w = parseFloat(c.style.width);
      return Number.isFinite(w) ? w: null
    });
    return {
      filters: filters.map(function(f) {
        return {
          text: f.text || '', values: (f.values ||[]).slice()
        }
      }), sort: {
        index: sortState.index, direction: sortState.direction
      }, stickyColumn: scroll.classList.contains('is-sticky-column'), stickyHeader: scroll.classList.contains('is-sticky-header'), widths: widths, userResized: cols.map(function(c) {
        var th = c._mvHeader;
        return ! !(th && th.classList.contains('mv-column-user-resized'))
      }), sized: block.classList.contains('table-sized'), tableWidth: block.style.getPropertyValue('--table-width') || '', tableHeight: block.style.getPropertyValue('--table-height') || '', scrollLeft: scroll.scrollLeft || 0, scrollTop: scroll.scrollTop || 0
    };
  }
  M.refreshTableText = function() {
    document.querySelectorAll('.md-table-block').forEach(function(block) {
      var actions = block.querySelectorAll('[data-action]');
      actions.forEach(function(btn) {
        var a = btn.dataset.action;
        var label = {
          'toggle-column': M.t('tableFirstColumn'), 'toggle-header': M.t('tableFirstRow'), 'toggle-both': M.t('tableBoth'), 'reset-columns': M.t('tableResetColumns'), 'reset-size': M.t('tableResetSize'), 'copy-table': M.t('tableCopy'), 'export-csv': M.t('tableCsv')
        }
        [a];
        if (label) btn.textContent =(btn.classList.contains('is-active') ? '✓ ': '') + label;
      });
      var clear = block.querySelector('.filter-clear');
      if (clear) clear.textContent = M.t('filterAllClear');
      block.querySelectorAll('.column-actions').forEach(function(actions) {
        actions.setAttribute('aria-label', M.t('columnActions'))
      });
      block.querySelectorAll('.column-sort').forEach(function(b) {
        var active = b.getAttribute('aria-pressed') === 'true';
        var th = b.closest('th');
        var title = th ? cleanCellText(th): '';
        b.title = active ?(b.textContent === '↓' ? M.t('sortDescending'): M.t('sortClear')): M.t('sortAscending');
        b.setAttribute('aria-label', title + ' ' + b.title)
      });
      block.querySelectorAll('.column-filter').forEach(function(b) {
        var th = b.closest('th');
        var title = th ? cleanCellText(th): '';
        b.title = M.t('filterColumn');
        b.setAttribute('aria-label', title + ' ' + b.title)
      });
      block.querySelectorAll('.column-copy').forEach(function(b) {
        var th = b.closest('th');
        var title = th ? cleanCellText(th): '';
        b.title = M.t('copyColumn');
        b.setAttribute('aria-label', title + ' ' + b.title)
      });
    });
    var pop = document.querySelector('.table-filter-popover');
    if (pop) {
      var titleEl = pop.querySelector('.filter-title');
      if (titleEl) {
        var raw = titleEl.dataset.columnTitle || titleEl.textContent.replace(/(で絞り込み|Filter )$/, '');
        titleEl.textContent = M.t('filterTitle').replace('{title}', raw);
        titleEl.dataset.columnTitle = raw;
      }
      var input = pop.querySelector('.filter-input');
      if (input) input.placeholder = M.t('filterInput');
      var st = pop.querySelector('.filter-special-title');
      if (st) st.textContent = M.t('filterSpecial');
      var vt = pop.querySelector('.filter-values-title');
      if (vt) vt.textContent = M.t('filterValues');
      var ap = pop.querySelector('.filter-apply');
      if (ap) ap.textContent = M.t('filterApply');
      var rs = pop.querySelector('.filter-reset');
      if (rs) rs.textContent = M.t('filterReset');
      var badges = pop.querySelectorAll('.filter-special-badge');
      if (badges.length >= 2) {
        badges[0].textContent = M.t('emptyValue');
        badges[1].textContent = M.t('nonEmptyValue');
      }
    }
  };
  function init(block) {
    var scroll = block.querySelector('.table-scroll'), table = block.querySelector('table');
    var heads = Array.from(table.querySelectorAll('thead th'));
    var tbody = table.tBodies[0];
    var cols =[];
    var initialWidths =[];
    function textWidth(text) {
      var value = String(text || '').replace(/\s+/g, ' ').trim();
      if ( ! value) return 0;
      var canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
      if ( ! ctx) return Math.min(420, Math.max(48, value.length * 8));
      ctx.font = '600 13px ' + getComputedStyle(document.body).fontFamily;
      var max = 0;
      value.split(/\r?\n/).forEach(function(line) {
        max = Math.max(max, ctx.measureText(line).width)
      });
      return max;
    }
    function preferredWidth(index) {
      var count = heads.length;
      var maxByColumns = count <= 2 ? 420: count <= 4 ? 300: count <= 7 ? 220: 160;
      var maxContent = 0;
      var headerText = cleanCellText(heads[index]);
      maxContent = Math.max(maxContent, textWidth(headerText) + 24);
      Array.from(tbody.rows).slice(0, 80).forEach(function(row) {
        if (row.cells[index]) maxContent = Math.max(maxContent, textWidth(cleanCellText(row.cells[index])) + 28);
      });
      return Math.min(maxByColumns, Math.max(96, Math.ceil(maxContent)));
    }
    function calculateInitialWidths() {
      var widths = heads.map(function(th, index) { return preferredWidth(index); });
      var available = scroll.clientWidth;
      var total = widths.reduce(function(sum, width) { return sum + width; }, 0);
      if (available > total && widths.length) {
        var extra = available - total;
        // Keep short identifier/numeric columns compact. Give more of the
        // spare width to columns whose measured content actually needs it.
        var weights = widths.map(function(width, index) {
          var header = cleanCellText(heads[index]).toLowerCase();
          var sample = Array.from(tbody.rows).slice(0, 30).map(function(row) {
            return row.cells[index] ? cleanCellText(row.cells[index]).trim() : '';
          }).filter(Boolean);
          var mostlyNumeric = sample.length > 0 && sample.filter(function(value) {
            return /^[+-]?(?:\d+(?:[.,]\d+)?|\d{4}-\d{2}-\d{2})$/.test(value);
          }).length / sample.length >= 0.7;
          var identifier = /^(id|no|番号|識別子|数量|年齢|件数|count|quantity|age)$/.test(header);
          return identifier || mostlyNumeric ? Math.max(1, width * 0.12) : width * width;
        });
        var active = widths.map(function(width, index) { return index; });
        while (extra > 0 && active.length) {
          var weightTotal = active.reduce(function(sum, index) { return sum + weights[index]; }, 0);
          var distributed = 0;
          active.forEach(function(index) {
            var add = Math.min(1200 - widths[index], Math.floor(extra * weights[index] / weightTotal));
            if (add > 0) { widths[index] += add; distributed += add; }
          });
          extra -= distributed;
          active = active.filter(function(index) { return widths[index] < 1200; });
          if (!distributed && extra > 0 && active.length) {
            widths[active[active.length - 1]] += 1;
            extra -= 1;
          }
        }
      }
      return widths;
    }
    function applyInitialWidths() {
      initialWidths = calculateInitialWidths();
      initialWidths.forEach(function(width, index) {
        if (cols[index]) cols[index].style.width = width + 'px';
      });
    }
    initialWidths = calculateInitialWidths();
    heads.forEach(function(th, index) {
      var c = document.createElement('col');
      c.style.width = initialWidths[index] + 'px';
      c._mvHeader = th;
      cols.push(c)
    });
    var cg = document.createElement('colgroup');
    cols.forEach(function(c) {
      cg.appendChild(c)
    });
    table.insertBefore(cg, table.firstChild);
    function resetColumns() {
      heads.forEach(function(th) {
        th.classList.remove('mv-column-user-resized', 'mv-column-compact', 'mv-column-vertical')
      });
      applyInitialWidths();
    }
    var filters = heads.map(function() {
      return {
        text: '', values: []
      }
    }), sortState = {
      index: - 1, direction: 0
    };
    var originalRows = Array.from(tbody.rows);
    var filterBar = document.createElement('div');
    filterBar.className = 'table-filter-status';
    filterBar.setAttribute('aria-live', 'polite');
    filterBar.hidden = true;
    filterBar.innerHTML = '<span class="filter-summary"></span><button type="button" class="toolbar-btn filter-clear">' + M.t('filterAllClear') + '</button>';
    block.querySelector('.table-toolbar').after(filterBar);
    filterBar.querySelector('.filter-clear').addEventListener('click', function() {
      filters.forEach(function(f) {
        f.text = '';
        f.values =[]
      });
      applyFilters();
      M.notify(M.t('allTableFiltersCleared'))
    });
    function visibleRows() {
      return Array.from(tbody.rows).filter(function(r) {
        return ! r.hidden
      }).length
    }
    function applyFilters() {
      Array.from(tbody.rows).forEach(function(row) {
        var ok = filters.every(function(f, i) {
          if (f.text) {
            var t =(row.cells[i] && cleanCellText(row.cells[i]) || '').toLocaleLowerCase();
            if (t.indexOf(f.text.toLocaleLowerCase()) < 0) return false
          }
          if (f.values.length) {
            var v =(row.cells[i] && cleanCellText(row.cells[i]) || '').trim();
            var matches = f.values.some(function(x) {
              return x === '__MV_EMPTY__' ? v === '': x === '__MV_NONEMPTY__' ? v !== '': x === v
            });
            if ( ! matches) return false
          }
          return true
        });
        row.hidden = ! ok
      });
      var active = filters.filter(function(f) {
        return f.text || f.values.length
      });
      filterBar.hidden = ! active.length;
      if (active.length) {
        var n = visibleRows(), total = tbody.rows.length;
        filterBar.querySelector('.filter-summary').textContent = M.t('filteringSummary').replace('{active}', active.length).replace('{shown}', n).replace('{total}', total);
      }
      heads.forEach(function(th, i) {
        var on = ! !(filters[i].text || filters[i].values.length);
        th.classList.toggle('is-filtered', on);
        var b = th.querySelector('.column-filter');
        if (b) {
          b.setAttribute('aria-pressed', String(on));
          b.textContent = on ? '●': '⌕'
        }
      });
      if (block._mvPersistState) block._mvPersistState();
    }
    function updateSortUI() {
      heads.forEach(function(th, i) {
        var b = th.querySelector('.column-sort');
        var active = sortState.index === i && sortState.direction !== 0;
        th.classList.toggle('is-sorted', active);
        th.setAttribute('aria-sort', active ?(sortState.direction === 1 ? 'ascending': 'descending'): 'none');
        if (b) {
          b.setAttribute('aria-pressed', String(active));
          b.textContent = active ?(sortState.direction === 1 ? '↑': '↓'): '↕';
          b.title = active ?(sortState.direction === 1 ? M.t('sortDescending'): M.t('sortClear')): M.t('sortAscending')
        }
      })
    }
    function sortBy(index, silent) {
      var next = sortState.index === index ? sortState.direction + 1: 1;
      if (next > 2) next = 0;
      sortState = {
        index: index, direction: next
      };
      var rows = Array.from(tbody.rows);
      if (next === 0) {
        originalRows.forEach(function(r) {
          tbody.appendChild(r)
        })
      } else {
        rows.sort(function(a, b) {
          var av = a.cells[index] ? cleanCellText(a.cells[index]): '';
          var bv = b.cells[index] ? cleanCellText(b.cells[index]): '';
          var c = compareValues(av, bv);
          return c *(next === 1 ? 1: - 1)
        });
        rows.forEach(function(r) {
          tbody.appendChild(r)
        })
      }
      updateSortUI();
      applyFilters();
      if (!silent) M.notify(next === 0 ?(M.t('sortCleared')): (next === 1 ?(M.t('sortedAscending')): (M.t('sortedDescending'))));
    }
    function openFilter(i, button) {
      document.querySelectorAll('.table-filter-popover').forEach(function(x) {
        x.remove()
      });
      var pop = document.createElement('div');
      pop.className = 'table-filter-popover';
      var vals = Array.from(new Set(Array.from(tbody.rows).map(function(r) {
        return(r.cells[i] && cleanCellText(r.cells[i]) || '').trim()
      }).filter(Boolean))).sort(function(a, b) {
        return a.localeCompare(b, 'ja')
      });
      var f = filters[i], title = cleanCellText(heads[i]) || '列';
      pop.innerHTML = '<div class="filter-title"></div><input class="filter-input" type="search" placeholder="' + M.t('filterInput') + '"><div class="filter-special-title">' + M.t('filterSpecial') + '</div><div class="filter-special"></div><div class="filter-values-title">' + M.t('filterValues') + '</div><input class="filter-value-search" type="search" placeholder="' + M.t('filterValueSearch') + '"><div class="filter-values"></div><div class="filter-actions"><button type="button" class="toolbar-btn filter-apply">' + M.t('filterApply') + '</button><button type="button" class="toolbar-btn filter-reset">' + M.t('filterReset') + '</button></div>';
      // Column names are untrusted Markdown content; assign them as text, not HTML.
      var titleEl = pop.querySelector('.filter-title');
      titleEl.textContent = M.t('filterTitle').replace('{title}', title);
      titleEl.dataset.columnTitle = title;
      var input = pop.querySelector('.filter-input');
      input.value = f.text;
      var values = pop.querySelector('.filter-values');
      var special = pop.querySelector('.filter-special');
      [['__MV_EMPTY__', M.t('emptyValue')], ['__MV_NONEMPTY__', M.t('nonEmptyValue')]].forEach(function(item) {
        var label = document.createElement('label');
        label.className = 'filter-value filter-special-option';
        var cb = document.createElement('input');
        cb.type = 'checkbox'; cb.value = item[0]; cb.checked = f.values.indexOf(item[0]) >= 0;
        var badge = document.createElement('span');
        badge.className = 'filter-special-badge'; badge.textContent = item[1];
        label.appendChild(cb); label.appendChild(badge); special.appendChild(label);
      });
      // Bound DOM size for high-cardinality columns; search can reveal later values.
      var MAX_VALUES = 500;
      var pendingSelected = (f.values || []).slice();
      // Keep the pending selection in sync with both checked and unchecked
      // visible options, while retaining selections hidden by value search/cap.
      function syncPendingSelection() {
        values.querySelectorAll('input[type="checkbox"]').forEach(function(x) {
          var index = pendingSelected.indexOf(x.value);
          if (x.checked && index < 0) pendingSelected.push(x.value);
          else if (!x.checked && index >= 0) pendingSelected.splice(index, 1);
        });
      }
      function renderValueList(query) {
        syncPendingSelection();
        values.textContent = '';
        var q = String(query || '').toLocaleLowerCase();
        var matched = 0, shown = 0;
        vals.forEach(function(v) {
          if (q && v.toLocaleLowerCase().indexOf(q) < 0) return;
          matched++;
          if (shown >= MAX_VALUES) return;
          shown++;
          var label = document.createElement('label'); label.className = 'filter-value';
          var cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = v;
          cb.checked = pendingSelected.indexOf(v) >= 0;
          cb.addEventListener('change', syncPendingSelection);
          label.appendChild(cb); label.appendChild(document.createTextNode(v)); values.appendChild(label);
        });
        if (matched > shown) {
          var note = document.createElement('div'); note.className = 'filter-values-note';
          note.textContent = M.t('filterValuesTruncated').replace('{n}', String(matched - shown));
          values.appendChild(note);
        }
      }
      renderValueList('');
      pop.querySelector('.filter-value-search').addEventListener('input', function() { renderValueList(this.value); });
      document.body.appendChild(pop);
      var br = button.getBoundingClientRect();
      pop.style.left = Math.min(window.innerWidth - pop.offsetWidth - 8, Math.max(8, br.left)) + 'px';
      pop.style.top = Math.min(window.innerHeight - pop.offsetHeight - 8, br.bottom + 6) + 'px';
      var closeOutside = function(ev) {
        if ( ! pop.contains(ev.target) && ev.target !== button) {
          pop.remove();
          document.removeEventListener('pointerdown', closeOutside, true)
        }
      };
      pop.querySelector('.filter-apply').onclick = function() {
        filters[i].text = input.value.trim();
        // Capture the latest visible checkbox state and preserve selections hidden
        // by value search/cap, then include special-condition checkboxes.
        syncPendingSelection();
        var checked = Array.from(pop.querySelectorAll('.filter-special input:checked')).map(function(x) { return x.value; });
        filters[i].values = Array.from(new Set(pendingSelected.filter(function(v) { return vals.indexOf(v) >= 0; }).concat(checked)));
        pop.remove();
        document.removeEventListener('pointerdown', closeOutside, true);
        applyFilters();
        M.notify(M.t('tableFiltered'))
      };
      pop.querySelector('.filter-reset').onclick = function() {
        filters[i] = {
          text: '', values: []
        };
        pop.remove();
        document.removeEventListener('pointerdown', closeOutside, true);
        applyFilters();
        M.notify(M.t('columnFilterCleared'))
      };
      setTimeout(function() {
        document.addEventListener('pointerdown', closeOutside, true);
        input.focus()
      }, 0);
    }
    function sync() {
      var c = scroll.classList.contains('is-sticky-column'), h = scroll.classList.contains('is-sticky-header');
      [['toggle-column', c], ['toggle-header', h], ['toggle-both', c && h]].forEach(function(x) {
        var b = block.querySelector('[data-action="' + x[0] + '"]');
        b.classList.toggle('is-active', x[1]);
        b.setAttribute('aria-pressed', String(x[1]));
        b.textContent =(x[1] ? '✓ ': '') +({
          'toggle-column': M.t('tableFirstColumn'), 'toggle-header': M.t('tableFirstRow'), 'toggle-both': M.t('tableBoth')
        }
        [x[0]])
      })
    }
    block.querySelectorAll('[data-action]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var a = btn.dataset.action;
        if (a === 'toggle-column') scroll.classList.toggle('is-sticky-column');
        else if (a === 'toggle-header') scroll.classList.toggle('is-sticky-header');
        else if (a === 'toggle-both') {
          var both = scroll.classList.contains('is-sticky-column') && scroll.classList.contains('is-sticky-header');
          scroll.classList.toggle('is-sticky-column', ! both);
          scroll.classList.toggle('is-sticky-header', ! both)
        }
        if (a === 'reset-columns') resetColumns();
        if (a === 'reset-size') {
          block.classList.remove('table-sized');
          block.style.removeProperty('--table-width');
          block.style.removeProperty('--table-height')
        }
        if (a === 'toggle-column' || a === 'toggle-header' || a === 'toggle-both') sync();
        if (block._mvPersistState) block._mvPersistState()
      })
    });
    sync();
    heads.forEach(function(th, idx) {
      // Keep the header label in its own box so the action controls never overlap it.
      var titleWrap = document.createElement('span');
      titleWrap.className = 'column-title';
      while (th.firstChild) titleWrap.appendChild(th.firstChild);
      th.appendChild(titleWrap);
      var actions = document.createElement('span');
      actions.className = 'column-actions';
      actions.setAttribute('aria-label', M.t('columnActions'));
      th.appendChild(actions);
      var sort = document.createElement('button');
      sort.type = 'button';
      sort.className = 'column-sort';
      sort.title = M.t('sortAscending');
      sort.setAttribute('aria-label', cleanCellText(th) + ' ' + M.t('sortAscending'));
      sort.setAttribute('aria-pressed', 'false');
      sort.textContent = '↕';
      actions.appendChild(sort);
      sort.addEventListener('click', function(ev) {
        ev.stopPropagation();
        sortBy(idx)
      });
      var fb = document.createElement('button');
      fb.type = 'button';
      fb.className = 'column-filter';
      fb.title = M.t('filterColumn');
      fb.setAttribute('aria-label', cleanCellText(th) + ' ' + M.t('filterColumn'));
      fb.setAttribute('aria-pressed', 'false');
      fb.textContent = '⌕';
      actions.appendChild(fb);
      fb.addEventListener('click', function(ev) {
        ev.stopPropagation();
        openFilter(idx, fb)
      });
      var cc = document.createElement('button');
      cc.type = 'button';
      cc.className = 'column-copy';
      cc.title = M.t('copyColumn');
      cc.setAttribute('aria-label', cleanCellText(th) + ' ' + M.t('copyColumn'));
      cc.textContent = '⧉';
      actions.appendChild(cc);
      cc.addEventListener('click', function(ev) {
        ev.stopPropagation();
        M.copy(columnTSV(table, idx), M.t('columnCopied'))
      });
      var r = document.createElement('span');
      r.className = 'column-resizer';
      r.tabIndex = 0;
      r.setAttribute('role', 'separator');
      r.setAttribute('aria-label', M.t('columnWidthResize'));
      r.dataset.columnIndex = String(idx);
      th.appendChild(r);
      function setColumnWidth(w) {
        w = Math.min(1200, Math.max(48, Math.round(w)));
        cols[idx].style.width = w + 'px';
        th.classList.add('mv-column-user-resized');
        syncColumnActionLayout();
        if (block._mvPersistState) block._mvPersistState();
      }
      var startX, startW;
      r.addEventListener('pointerdown', function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        r.setPointerCapture(ev.pointerId);
        startX = ev.clientX;
        startW = parseFloat(cols[idx].style.width) || cols[idx].getBoundingClientRect().width;
        function move(e) {
          setColumnWidth(startW + e.clientX - startX)
        }
        function up() {
          r.removeEventListener('pointermove', move);
          r.removeEventListener('pointerup', up);
          r.removeEventListener('pointercancel', up);
          r.removeEventListener('lostpointercapture', up);
        }
        r.addEventListener('pointermove', move);
        r.addEventListener('pointerup', up);
        r.addEventListener('pointercancel', up);
        r.addEventListener('lostpointercapture', up);
      });
      r.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          var w = parseFloat(cols[idx].style.width) || cols[idx].getBoundingClientRect().width;
          setColumnWidth(w +(e.key === 'ArrowRight' ? 20: - 20))
        }
      });
    });
    // Actions are horizontal by default for every column. They are switched to
    // vertical only after that specific column has been explicitly narrowed by
    // the user. Because the normal action group is absolutely positioned in CSS,
    // it no longer prevents any column from being narrowed in the first place.
    function syncColumnActionLayout() {
      heads.forEach(function(th, index) {
        /* The col element is the single source of truth. Never infer the state
                from TH geometry: fixed-layout tables can redistribute intrinsic cell
                content and make neighbouring THs report misleading widths. */
        var w = parseFloat(cols[index] && cols[index].style.width);
        if ( ! Number.isFinite(w)) w = th.getBoundingClientRect().width;
        var userResized = th.classList.contains('mv-column-user-resized');
        th.classList.toggle('mv-column-compact', userResized && w < 150);
        th.classList.toggle('mv-column-vertical', userResized && w < 110);
      });
    }
    block._mvGetTableState = function() {
      return serializeTableState(block, filters, sortState, cols, scroll)
    };
    block._mvPersistState = function() {
      block._mvTableState = block._mvGetTableState()
    };
    block._mvRestoreTableState = function(state) {
      if ( ! state) return;
      if (Array.isArray(state.filters)) {
        state.filters.forEach(function(f, i) {
          if (filters[i]) {
            filters[i].text = f.text || '';
            filters[i].values = Array.isArray(f.values) ? f.values.slice(): []
          }
        })
      }
      if (state.widths) state.widths.forEach(function(w, i) {
        if (Number.isFinite(w) && cols[i]) {
          cols[i].style.width = w + 'px';
          if (state.userResized && state.userResized[i]) heads[i].classList.add('mv-column-user-resized')
        }
      });
      if (state.sized) {
        block.classList.add('table-sized');
        if (state.tableWidth) block.style.setProperty('--table-width', state.tableWidth);
        if (state.tableHeight) block.style.setProperty('--table-height', state.tableHeight)
      }
      scroll.classList.toggle('is-sticky-column', ! ! state.stickyColumn);
      scroll.classList.toggle('is-sticky-header', ! ! state.stickyHeader);
      sync();
      syncColumnActionLayout();
      if (state.sort && Number.isInteger(state.sort.index) && state.sort.index >= 0 && state.sort.direction) {
        sortState = {
          index: state.sort.index, direction: 0
        };
        sortBy(state.sort.index, true);
        if (state.sort.direction === 2) sortBy(state.sort.index, true);
      } else {
        sortState = {
          index: - 1, direction: 0
        };
        updateSortUI();
        applyFilters();
      }
      if (typeof state.scrollLeft === 'number') scroll.scrollLeft = state.scrollLeft;
      if (typeof state.scrollTop === 'number') scroll.scrollTop = state.scrollTop;
      block._mvPersistState();
    };
    syncColumnActionLayout();
    updateSortUI();
    var copy = block.querySelector('[data-action="copy-table"]');
    copy.addEventListener('click', function() {
      M.copy(tableTSV(table), M.t('tableCopied'))
    });
    block.querySelector('[data-action="export-csv"]').addEventListener('click', function() {
      try {
        var blocks = Array.prototype.slice.call(document.querySelectorAll('.md-table-block'));
        var idx = blocks.indexOf(block) + 1;
        var fnEl = document.querySelector('.filename');
        var base = (fnEl && fnEl.textContent ? fnEl.textContent : 'table').replace(/\.[^.]+$/, '');
        M.exportCsv(csv(table), base + '-table-' + idx + '.csv');
      } catch (e) { M.notify(M.t('csvSaveFailed')); }
    });
    var rightHandle = block.querySelector('.table-right-resizer'), handle = block.querySelector('.table-resize-handle'), sx, sy, sw, sh;
    rightHandle.addEventListener('pointerdown', function(ev) {
      ev.preventDefault();
      rightHandle.setPointerCapture(ev.pointerId);
      sx = ev.clientX;
      sw = block.getBoundingClientRect().width;
      block.classList.add('table-sized');
      function mv(e) {
        var maxW = block.parentElement.clientWidth;
        block.style.setProperty('--table-width', Math.min(maxW, Math.max(320, sw + e.clientX - sx)) + 'px')
      }
      function up() {
        rightHandle.removeEventListener('pointermove', mv);
        rightHandle.removeEventListener('pointerup', up);
        rightHandle.removeEventListener('pointercancel', up);
        rightHandle.removeEventListener('lostpointercapture', up);
        if (block._mvPersistState) block._mvPersistState();
        M.notify(M.t('tableWidthChanged'))
      }
      rightHandle.addEventListener('pointermove', mv);
      rightHandle.addEventListener('pointerup', up);
      rightHandle.addEventListener('pointercancel', up);
      rightHandle.addEventListener('lostpointercapture', up);
    });
    handle.addEventListener('pointerdown', function(ev) {
      ev.preventDefault();
      handle.setPointerCapture(ev.pointerId);
      sx = ev.clientX;
      sy = ev.clientY;
      sw = block.getBoundingClientRect().width;
      sh = scroll.getBoundingClientRect().height;
      block.classList.add('table-sized');
      function mv(e) {
        var parent = block.parentElement;
        var maxW = Math.max(320, parent.clientWidth);
        block.style.setProperty('--table-width', Math.min(maxW, Math.max(320, sw + e.clientX - sx)) + 'px');
        block.style.setProperty('--table-height', Math.min(window.innerHeight * .8, Math.max(160, sh + e.clientY - sy)) + 'px')
      }
      function up() {
        handle.removeEventListener('pointermove', mv);
        handle.removeEventListener('pointerup', up);
        handle.removeEventListener('pointercancel', up);
        handle.removeEventListener('lostpointercapture', up);
        if (block._mvPersistState) block._mvPersistState();
        M.notify(M.t('tableSizeChanged'))
      }
      handle.addEventListener('pointermove', mv);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
      handle.addEventListener('lostpointercapture', up)
    });
    if (typeof ResizeObserver === 'function') {
      var tableWidthObserver = new ResizeObserver(function() {
        if (heads.some(function(th) { return th.classList.contains('mv-column-user-resized'); })) return;
        applyInitialWidths();
      });
      tableWidthObserver.observe(scroll);
      block._mvTableWidthObserver = tableWidthObserver;
    }
  }
  M.disposeTableObservers = function(root) {
    if (!root) return;
    root.querySelectorAll('.md-table-block').forEach(function(block) {
      if (block._mvTableWidthObserver) {
        block._mvTableWidthObserver.disconnect();
        block._mvTableWidthObserver = null;
      }
    });
  };
  function tableSignature(block) {
    var cells = block.querySelectorAll('thead th');
    if ( ! cells.length) cells = block.querySelectorAll('tr:first-child th, tr:first-child td');
    // cleanCellText strips the column-action buttons; the sort button's
    // glyph is state-dependent (↕ vs ↑/↓), so raw textContent would make
    // the signature differ between the sorted table and its re-render.
    return Array.prototype.map.call(cells, function(c) {
      return cleanCellText(c).trim()
    }).join('|').slice(0, 200);
  }
  M.captureTableStates = function(root) {
    var out =[];
    if ( ! root) return out;
    root.querySelectorAll('.md-table-block').forEach(function(block) {
      var state = block._mvGetTableState ? block._mvGetTableState(): null;
      out.push(state ? {
        sig: tableSignature(block), data: state
      }: null)
    });
    return out;
  };
  M.restoreTableStates = function(root, states) {
    if ( ! root || ! Array.isArray(states)) return;
    var pool = states.slice();
    root.querySelectorAll('.md-table-block').forEach(function(block) {
      if ( ! block._mvRestoreTableState) return;
      var sig = tableSignature(block);
      var poolIndex = -1;
      for (var k = 0; k < pool.length; k++) {
        if (pool[k] && typeof pool[k].sig === 'string' && pool[k].sig === sig) { poolIndex = k; break; }
      }
      if (poolIndex < 0) return;
      var entry = pool.splice(poolIndex, 1)[0];
      if (entry.data) block._mvRestoreTableState(entry.data);
    });
  };
  // Initialize tables in time-boxed slices so a document with many tables
  // does not block the preview for seconds: the document is readable and
  // interactive after the first slice, and initialization continues in the
  // background. shouldContinue (optional) aborts the remaining slices when
  // the caller has moved on to a newer render.
  M.initTables = function(root, shouldContinue) {
    var blocks = Array.prototype.slice.call(root.querySelectorAll('.md-table-block'));
    if (!blocks.length) return Promise.resolve();
    var index = 0;
    return new Promise(function(resolve) {
      function step() {
        if (shouldContinue && ! shouldContinue()) {
          resolve();
          return;
        }
        var start = performance.now();
        while (index < blocks.length) {
          init(blocks[index]);
          index++;
          if (performance.now() - start >= 8) break;
        }
        if (index >= blocks.length) {
          resolve();
          return;
        }
        if (window.requestAnimationFrame) requestAnimationFrame(step);
        else setTimeout(step, 0);
      }
      step();
    });
  };
})(window.MarkdownViewer);
