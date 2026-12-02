// Light, or dark when the visitor chose it with the ☾ button: the one thing kept in this browser, never sent anywhere.
(function () {
  var root = document.documentElement, key = 'milkie-theme';
  function stored() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#121015' : '#FBF7F3');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.textContent = theme === 'dark' ? '☀︎' : '☾';
      b.setAttribute('aria-pressed', String(theme === 'dark'));
    });
  }
  // ?theme=dark or ?theme=light shows that look without keeping it, for the design gallery's captures.
  var asked = (location.search.match(/[?&]theme=(dark|light)/) || [])[1];
  root.setAttribute('data-theme', asked || (stored() === 'dark' ? 'dark' : 'light'));
  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme'));
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        apply(next);
        try { if (next === 'dark') localStorage.setItem(key, 'dark'); else localStorage.removeItem(key); } catch (e) {}
      });
    });
  });
})();

// Picks English or Greek. The choice lives in the address (#el or #en), never in cookies or storage.
(function () {
  var root = document.documentElement;
  function fromHash() {
    var h = location.hash.replace('#', '');
    return h === 'el' || h === 'en' ? h : null;
  }
  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + '#' + lang);
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
  }
  var start = fromHash() || ((navigator.language || 'en').toLowerCase().indexOf('el') === 0 ? 'el' : 'en');
  root.setAttribute('data-lang', start);
  document.addEventListener('DOMContentLoaded', function () {
    apply(start);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-set-lang');
        apply(lang);
        history.replaceState(null, '', location.pathname + '#' + lang);
      });
    });
  });
  window.addEventListener('hashchange', function () { var l = fromHash(); if (l) apply(l); });
})();
