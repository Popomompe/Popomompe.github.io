(function () {
  var root = document.documentElement;
  var theme = document.getElementById('theme');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');

  // Theme toggle (dark by default, choice is remembered)
  function syncTheme() {
    var dark = root.getAttribute('data-theme') !== 'light';
    theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  theme.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  // Mobile menu
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Project filter tabs
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('.proj');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      cards.forEach(function (card) {
        card.classList.toggle('hidden', f !== 'all' && card.getAttribute('data-cat') !== f);
      });
    });
  });

  // Copy email
  var copy = document.getElementById('copy');
  var note = document.getElementById('copied');
  var email = 'popomompe5@gmail.com';
  function done(ok) {
    copy.textContent = ok ? 'Copied!' : 'Copy Email';
    note.textContent = ok ? 'Email address copied to your clipboard.' : 'Could not copy. Please copy it manually: ' + email;
    setTimeout(function () { copy.textContent = 'Copy Email'; note.textContent = ''; }, 2500);
  }
  copy.addEventListener('click', function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
    } else {
      var t = document.createElement('textarea');
      t.value = email; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t); done(ok);
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
