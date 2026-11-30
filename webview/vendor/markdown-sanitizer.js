/*
 * Markdown Workbench S - strict local HTML sanitizer.
 *
 * This is a small allow-list sanitizer for the HTML shapes emitted by the
 * bundled Markdown parser. It is intentionally not a DOMPurify distribution.
 * Unrecognized elements/attributes are removed; dangerous containers are
 * removed with their contents. All URLs are checked before they are retained.
 */
(function (window) {
  'use strict';

  var allowedTags = new Set((
    'a abbr b blockquote br caption code dd del details div dl dt em h1 h2 h3 h4 h5 h6 hr ' +
    'i img input kbd li mark ol p pre s span strong sub summary sup table tbody td th thead tr ul'
  ).split(/\s+/));
  var dropWithContent = new Set('script style iframe object embed form base meta link svg math template noscript'.split(/\s+/));
  var globalAttrs = new Set((
    'class title id aria-label aria-level aria-expanded aria-pressed data-heading-level data-code-lang'
  ).split(/\s+/));
  var tagAttrs = {
    a: new Set(['href', 'title']),
    img: new Set(['src', 'alt', 'title', 'width', 'height']),
    input: new Set(['type', 'checked', 'disabled']),
    td: new Set(['colspan', 'rowspan', 'align']),
    th: new Set(['colspan', 'rowspan', 'align', 'scope']),
    ol: new Set(['start'])
  };

  function safeUrl(value, isImage) {
    var raw = String(value || '').trim();
    if (!raw || /[\u0000-\u001f\u007f]/.test(raw)) return false;
    var compact = raw.replace(/[\u0000-\u0020\u007f]+/g, '').toLowerCase();
    if (/^(?:javascript|vbscript|file|filesystem):/.test(compact)) return false;
    if (/^data:/.test(compact)) {
      return !!isImage && /^data:image\/(?:png|gif|jpe?g|webp|avif|svg\+xml)(?:;base64|;utf8)?,/i.test(compact);
    }
    if (/^[a-z][a-z0-9+.-]*:/.test(compact)) {
      return isImage ? /^(?:https?:|vscode-webview-resource:)/.test(compact) : /^(?:https?:|mailto:|tel:)/.test(compact);
    }
    if (/^\/\//.test(raw) || /^\\/.test(raw)) return false;
    return true;
  }

  function sanitize(html) {
    var template = document.createElement('template');
    template.innerHTML = String(html == null ? '' : html);
    var root = template.content;

    function cleanChildren(parent) {
      Array.from(parent.childNodes).forEach(function (node) {
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        var tag = node.tagName.toLowerCase();
        if (dropWithContent.has(tag) || !allowedTags.has(tag)) {
          if (dropWithContent.has(tag)) {
            node.remove();
          } else {
            // Keep harmless text/children for unsupported formatting tags.
            cleanChildren(node);
            while (node.firstChild) parent.insertBefore(node.firstChild, node);
            node.remove();
          }
          return;
        }

        Array.from(node.attributes).forEach(function (attr) {
          var name = attr.name.toLowerCase();
          var value = attr.value;
          var permitted = globalAttrs.has(name) || (tagAttrs[tag] && tagAttrs[tag].has(name));
          if (!permitted || /^on/i.test(name) || name === 'style' || name === 'srcdoc' || name === 'formaction') {
            node.removeAttribute(attr.name);
            return;
          }
          if (name === 'href' && !safeUrl(value, false)) node.removeAttribute(attr.name);
          if (name === 'src' && !safeUrl(value, true)) node.removeAttribute(attr.name);
          if (name === 'class' && !/^[a-zA-Z0-9_ -]*$/.test(value)) node.removeAttribute(attr.name);
          if (name === 'id' && !/^[a-zA-Z][a-zA-Z0-9_.:-]*$/.test(value)) node.removeAttribute(attr.name);
          if (name === 'type' && !(tag === 'input' && value.toLowerCase() === 'checkbox')) node.removeAttribute(attr.name);
          if ((name === 'colspan' || name === 'rowspan' || name === 'start' || name === 'width' || name === 'height') && !/^\d{1,5}$/.test(value)) node.removeAttribute(attr.name);
          if (name === 'align' && !/^(left|right|center)$/i.test(value)) node.removeAttribute(attr.name);
          if (name === 'scope' && !/^(row|col|rowgroup|colgroup)$/i.test(value)) node.removeAttribute(attr.name);
        });
        cleanChildren(node);
      });
    }

    cleanChildren(root);
    return template.innerHTML;
  }

  window.MarkdownViewer = window.MarkdownViewer || {};
  window.MarkdownViewer.sanitizeHtml = sanitize;
})(window);
