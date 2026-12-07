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

  // ---- Projects: data and mini-UI mockups ----
  var G = 'https://github.com/Popomompe/', L = 'https://popomompe.github.io/';
  var r = function (x, y, w, h, c, q) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q || 4) + '"/>'; };
  var tx = function (x, y, s, c, z) { return '<text class="' + (c || 'x') + '" x="' + x + '" y="' + y + '"' + (z ? ' style="font-size:' + z + 'px"' : '') + '>' + s + '</text>'; };
  var rows = function (n, f) { var o = ''; for (var i = 0; i < n; i++) o += f(i); return o; };
  var M = {
    desk: rows(3, function (i) { return r(14 + i * 102, 14, 88, 42, 's2', 8) + tx(24 + i * 102, 32, ['Open', 'In Progress', 'Resolved'][i], 'x', 9) + r(24 + i * 102, 41, [40, 56, 30][i], 5, ['t', 'b', 'g'][i], 2.5); }) +
          rows(3, function (i) { return r(14, 70 + i * 34, 292, 28, 's2', 7) + r(26, 82 + i * 34, [130, 100, 115][i], 5, 'm', 2.5) + r(236, 78 + i * 34, 58, 12, ['a', 'b', 'g'][i], 6); }),
    coach: r(110, 8, 100, 164, 's2', 14) + r(122, 22, 76, 6, 't', 3) + rows(4, function (i) { return r(126 + i * 20, 38, 10, 10, i < 2 ? 't' : 'm', 5); }) +
           r(122, 60, 76, 16, 's', 4) + r(122, 84, 76, 16, 's', 4) + r(122, 108, 76, 28, 's', 4) + r(122, 146, 76, 16, 't', 8) + tx(150, 157, 'Next', 'd', 8),
    bill: r(60, 10, 200, 160, 's2', 8) + tx(76, 32, 'INVOICE', 't', 12) +
          rows(3, function (i) { return r(76, 46 + i * 16, [110, 90, 100][i], 5, 'm', 2.5) + r(220, 46 + i * 16, 28, 5, 'm', 2.5); }) +
          r(76, 102, 172, 1.5, 'm', 1) + tx(76, 120, 'VAT 15%', 'x', 9) + tx(204, 120, 'R 150.00', 'x', 9) + tx(76, 146, 'Total (ZAR)', 't', 10) + tx(196, 146, 'R 1 150.00', 't', 10),
    job: rows(3, function (i) { return r(14 + i * 102, 14, 92, 152, 's2', 8) + tx(22 + i * 102, 30, ['Applied', 'Interview', 'Offer'][i], 'x', 9) +
          rows([2, 2, 1][i], function (j) { return r(22 + i * 102, 40 + j * 40, 76, 32, 's', 6) + r(28 + i * 102, 50 + j * 40, 50, 4, 'm', 2) + r(28 + i * 102, 59 + j * 40, 30, 4, ['b', 'a', 'g'][i], 2); }); }),
    house: r(70, 10, 180, 160, 's2', 10) + r(80, 20, 160, 66, 'bo', 6) + tx(82, 106, '4 Bedroom House', 'x', 10) + tx(82, 124, 'R2,000,000', 't', 11) +
           r(82, 134, 40, 12, 's', 6) + r(128, 134, 40, 12, 's', 6) + r(82, 152, 62, 12, 't', 6),
    term: r(10, 10, 300, 160, 'd2', 8) + r(22, 22, 8, 8, 'rd', 4) + r(36, 22, 8, 8, 'a', 4) + r(50, 22, 8, 8, 'g', 4) +
          tx(22, 56, '$ python clean_data.py contacts_raw.csv', 't mo', 9) + tx(22, 78, '6 rows read: 2 kept, 4 rejected', 'g mo', 9) +
          tx(22, 98, 'rejected: invalid email', 'a mo', 9) + tx(22, 114, 'rejected: duplicate email', 'a mo', 9) + tx(22, 138, '$ python -m unittest', 't mo', 9) + tx(22, 154, 'Ran 6 tests ... OK', 'g mo', 9),
    inv: rows(5, function (i) { return r(14, 14 + i * 28, 292, 22, 's2', 5) + r(24, 23 + i * 28, [90, 70, 100, 80, 60][i], 4, 'm', 2) + r(190, 22 + i * 28, 30, 6, 'm', 2) + r(240, 19 + i * 28, 54, 12, ['g', 'a', 'g', 'rd', 'g'][i], 6); })
  };
  var P = [
    { t: 'SupportDesk SA &mdash; IT Helpdesk &amp; Asset Register', c: 'live data', m: 'desk', s: ['Python 3', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'], live: L + 'supportdesk-it-system/', code: G + 'supportdesk-it-system',
      d: 'Full-stack IT Helpdesk &amp; hardware Asset Register with SQLite database, ticket workflow (Open -&gt; In Progress -&gt; Resolved), device tracking, Excel CSV exports, dark/light mode, and 9 unit &amp; HTTP API tests.' },
    { t: 'MzansiBill &mdash; Quote, Invoice &amp; 15% VAT Tracker', c: 'live', m: 'bill', s: ['HTML5', 'CSS3', 'JavaScript'], live: L + 'mzansibill-invoice-tracker/', code: G + 'mzansibill-invoice-tracker',
      d: 'Financial web app for South African small businesses in ZAR (R) with automatic 15% VAT calculation, 1-click quote-to-invoice conversion, automatic overdue detection, localStorage persistence, and print-to-PDF invoices.' },
    { t: 'JobTrack SA &mdash; Job Application &amp; Interview Tracker', c: 'live', m: 'job', s: ['HTML5', 'CSS3', 'JavaScript'], live: L + 'jobtrack-sa/', code: G + 'jobtrack-sa',
      d: 'Job application tracker for South African job seekers showing live response-rate analytics, status filters, automatic overdue follow-up alerts, dark/light themes, localStorage persistence, and 1-click CSV export.' },
    { t: 'Problem Solver Coach', c: 'live', m: 'coach', s: ['Flutter', 'Dart'], live: L + 'problem-solver-coach/', code: G + 'problem-solver-coach',
      d: 'Cross-platform Flutter app guiding users through structured problem-solving with a 4-step validated form, solution scoring, progress tracking, local storage, clean architecture (models/services/screens), and unit tests.' },
    { t: "Popo's HouseHaven &mdash; Real Estate Listings Website", c: 'live', m: 'house', s: ['HTML5', 'CSS3', 'JavaScript'], live: L + 'Popos-HouseHaven/', code: G + 'Popos-HouseHaven',
      d: 'Responsive real estate listings site featuring 27 sample property listings, an interactive bond calculator, and South African province/city filters.' },
    { t: 'Data Cleaning Tool', c: 'data', m: 'term', s: ['Python', 'Unit Testing'], code: G + 'data-cleaning-tool',
      d: 'Python CLI script that cleans and validates CSV contact records, formats South African (+27) phone numbers, removes duplicates, and logs rejected rows with reasons. Covered by 6 unit tests.' },
    { t: 'Inventory Tracking System', c: 'data', m: 'inv', s: ['Microsoft Excel', 'Formulas', 'Dashboard'], code: G + 'inventory-tracking-system',
      d: 'Microsoft Excel stock tracker with automated formulas, drop-down data validation, conditional formatting, and a reorder-alert dashboard.' }
  ];
  /*RENDER*/
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var list = document.getElementById('plist');
  list.innerHTML = P.map(function (p) {
    return '<article class="card proj" data-cats="' + p.c + '"><div class="preview"><svg class="mk" viewBox="0 0 320 180" role="img" aria-label="Preview of ' + p.t.replace(/&[a-z]+;/g, ' ') + '">' + M[p.m] + '</svg>' +
      (p.live ? '<span class="pill-live">&#9679; Live App</span>' : '<span class="pill-live spacer" aria-hidden="true">&#9679; Live App</span>') + '</div><h3>' + p.t + '</h3><p>' + p.d + '</p><ul class="tags">' +
      p.s.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><div class="links">' +
      (p.live ? '<a class="btn small primary" href="' + p.live + '" target="_blank" rel="noopener">Live Demo</a>' : '') +
      '<a class="btn small ' + (p.live ? 'ghost' : 'primary') + '" href="' + p.code + '" target="_blank" rel="noopener">View Code</a></div></article>';
  }).join('');

  // Filter chips
  var chips = document.querySelectorAll('.chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      list.querySelectorAll('.proj').forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cats').split(' ').indexOf(f) > -1;
        card.hidden = !show; card.classList.remove('show');
        if (show && !reduce) { void card.offsetWidth; card.classList.add('show'); }
      });
    });
  });

  // Scroll reveal
  var targets = document.querySelectorAll('.sec h2, .sec .card, .about, .filters, .term');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.remove('reveal'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in'); io.unobserve(e.target);
        setTimeout(function () { e.target.classList.remove('reveal', 'in'); }, 750);
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // Active section in the nav
  var links = document.querySelectorAll('#menu a');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (sec) { so.observe(sec); });
  }

  // Back to top
  var top = document.getElementById('totop');
  window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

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
