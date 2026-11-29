window.MarkdownViewer = window.MarkdownViewer || {
};
(function(M) {
  document.addEventListener('keydown', function(e) {
    var tag =(e.target.tagName || '').toLowerCase(), typing =['input', 'textarea', 'select'].indexOf(tag) >= 0;
    if (e.key === 'Escape') {
      M.closeSearch && M.closeSearch();
      document.querySelectorAll('.modal.open').forEach(function(x) {
        x.classList.remove('open')
      })
    }
    if (typing) return;
    if (e.ctrlKey && e.key.toLowerCase() === 'o') {
      e.preventDefault();
      var fileInput = document.getElementById('file-input');
      if (fileInput) fileInput.click()
    } else if (e.ctrlKey && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      M.openSearch()
    } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      M.toggleDark()
    } else if (e.key === 'Home') {
      window.scrollTo({
        top: 0, behavior: 'smooth'
      })
    } else if (e.key === 'End') {
      window.scrollTo({
        top: document.documentElement.scrollHeight, behavior: 'smooth'
      })
    }
  })
})(window.MarkdownViewer);
