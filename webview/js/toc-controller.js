window.MarkdownViewer = window.MarkdownViewer || {
};
(function(M) {
  var tocObserver = null;
  M.disposeTocObserver = function() {
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
  };
  M.buildToc = function(root) {
    var toc = document.querySelector('.toc');
    M.disposeTocObserver();
    if ( ! toc) return;
    toc.innerHTML = '';
    var seen = {};
    var hs = Array.from(root.querySelectorAll('h1,h2,h3,h4,h5,h6'));
    hs.forEach(function(h, i) {
      h.dataset.tocIndex = i + 1;
      if (!h.dataset.headingLevel) h.dataset.headingLevel = h.tagName.slice(1);
    });
    hs.forEach(function(h) {
      var base = h.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\s-]/gu, '').replace(/\s+/g, '-') || 'heading';
      if (/^(?:constructor|prototype|toString|valueOf|hasOwnProperty|document|window|location|name|length|forms|images|links|scripts|all|body|head|cookie|referrer|domain|write|open|close)$/i.test(base)) base = 'heading-' + base;
      seen[base] =(seen[base] || 0) + 1;
      var id = base +(seen[base] > 1 ? '-' +(seen[base] - 1): '');
      h.id = id;
      var li = document.createElement('li'), a = document.createElement('button');
      a.type = 'button';
      a.className = 'toc-link';
      a.dataset.targetId = id;
      a.dataset.level = h.getAttribute('data-heading-level') || h.tagName.slice(1);
      a.textContent =(M.settings.numbered ? h.dataset.tocIndex + ' ': '') + h.textContent;
      a.setAttribute('aria-label', M.t('tocGoTo').replace('{title}', h.textContent));
      a.onclick = function() {
        var target = document.getElementById(this.dataset.targetId);
        if (target) {
          var parentDetails = target.closest('details');
          while (parentDetails) {
            parentDetails.open = true;
            parentDetails = parentDetails.parentElement ? parentDetails.parentElement.closest('details') : null;
          }
          var toolbar = document.querySelector('.reading-toolbar');
          var toolbarBottom = toolbar ? toolbar.getBoundingClientRect().bottom: 0;
          var gap = 12;
          var targetTop = target.getBoundingClientRect().top;
          var top = window.scrollY + targetTop - toolbarBottom - gap;
          window.scrollTo({
            top: Math.max(0, top), behavior: 'smooth'
          });
        }
        if (innerWidth < 900) {
          var side = document.querySelector('.sidebar');
          if (side) side.classList.remove('open');
          var btn = document.getElementById('toc-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false')
        }
      };
      li.appendChild(a);
      toc.appendChild(li)
    });
    var links = Array.from(toc.querySelectorAll('.toc-link'));
    if (typeof IntersectionObserver === 'function') {
      tocObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(e) {
          if (e.isIntersecting) {
            links.forEach(function(a) {
              a.classList.toggle('is-current', a.dataset.targetId === e.target.id)
            })
          }
        })
      }, {
        root: null, rootMargin: '-15% 0px -70% 0px', threshold: 0
      });
      hs.forEach(function(h) { tocObserver.observe(h); });
    }
    document.querySelector('.toc-search').oninput = function() {
      var q = this.value.toLowerCase();
      links.forEach(function(a) {
        a.parentElement.style.display = a.textContent.toLowerCase().includes(q) ? '': 'none'
      })
    }
  }
})(window.MarkdownViewer);
