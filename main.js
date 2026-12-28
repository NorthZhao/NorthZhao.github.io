/* 主页渲染脚本：读取 data.js 中的 window.SITE 并生成页面。一般无需修改。 */
(function () {
  'use strict';
  var S = window.SITE || {};
  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- 线性图标（无外部依赖） ---------- */
  var ICONS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    scholar: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 9v6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    cv: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    blog: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    bilibili: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="m8 3 2 3m6-3-2 3M9 12v2m6-2v2"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    org: '<path d="M3 21h18M5 21V10m14 11V10M9 21v-6h6v6M2 10l10-6 10 6"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
  };
  function icon(name) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.link) + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function has(a) { return Array.isArray(a) && a.length > 0; }
  function initials(name) {
    var parts = String(name || '?').trim().split(/\s+/);
    return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2)).toUpperCase();
  }
  function plain(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent; }

  /* ---------- 占位缩略图：每种风格一张手绘 SVG ---------- */
  function thumbSVG(style, seed) {
    var r = mulberry(hash(seed || style));
    var bg = '<rect width="320" height="200" fill="var(--accent-soft)"/>';
    var g = '';
    if (style === 'attn') {
      var words = 7, xs = [], y = 150;
      for (var i = 0; i < words; i++) xs.push(40 + i * 40);
      var pairs = [[5, 1, .9], [5, 3, .35], [2, 0, .5], [6, 4, .4], [3, 1, .25]];
      pairs.forEach(function (p) {
        var a = xs[p[0]], b = xs[p[1]], h = Math.abs(a - b) * .75;
        g += '<path d="M' + a + ' ' + (y - 14) + ' C' + a + ' ' + (y - 14 - h) + ' ' + b + ' ' + (y - 14 - h) + ' ' + b + ' ' + (y - 14) + '" fill="none" stroke="var(--accent)" stroke-linecap="round" stroke-width="' + (1 + p[2] * 7) + '" opacity="' + (.2 + p[2] * .75) + '"/>';
      });
      xs.forEach(function (x, k) {
        g += '<rect x="' + (x - 15) + '" y="' + (y - 12) + '" width="30" height="26" rx="7" fill="var(--card)" stroke="' + (k === 5 ? 'var(--accent)' : 'var(--line)') + '" stroke-width="1.5"/>';
        g += '<rect x="' + (x - 7) + '" y="' + (y - 1) + '" width="14" height="3" rx="1.5" fill="var(--faint)" opacity=".7"/>';
      });
    } else if (style === 'chart') {
      g += '<path d="M30 170H295M30 30V170" stroke="var(--line)" stroke-width="2"/>';
      var pts = [], v = 120;
      for (var j = 0; j <= 12; j++) { v = Math.max(45, Math.min(160, v - 6 + (r() - .5) * 26)); pts.push((30 + j * 22) + ',' + v.toFixed(1)); }
      g += '<polyline points="' + pts.join(' ') + ' 294,170 30,170" fill="var(--accent)" opacity=".12"/>';
      g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
      for (var b = 0; b < 12; b++) { var hb = 10 + r() * 34; g += '<rect x="' + (36 + b * 22) + '" y="' + (170 - hb) + '" width="10" height="' + hb + '" rx="2" fill="var(--accent)" opacity=".22"/>'; }
    } else if (style === 'grid') {
      for (var row = 0; row < 5; row++) for (var col = 0; col < 9; col++) {
        var o = r(); g += '<rect x="' + (34 + col * 29) + '" y="' + (28 + row * 29) + '" width="24" height="24" rx="6" fill="var(--accent)" opacity="' + (.08 + o * o * .8).toFixed(2) + '"/>';
      }
    } else if (style === 'skyplot') {
      // GNSS 天空图：同心圆 = 仰角，方位刻度，卫星点 + 轨迹
      var X = 160, Y = 100, RR = 82;
      [1, 2 / 3, 1 / 3].forEach(function (f) { g += '<circle cx="' + X + '" cy="' + Y + '" r="' + (RR * f) + '" fill="none" stroke="var(--accent)" stroke-opacity=".25"/>'; });
      for (var az = 0; az < 360; az += 30) { var ar = az * Math.PI / 180; g += '<line x1="' + X + '" y1="' + Y + '" x2="' + (X + RR * Math.sin(ar)).toFixed(1) + '" y2="' + (Y - RR * Math.cos(ar)).toFixed(1) + '" stroke="var(--accent)" stroke-opacity=".12"/>'; }
      g += '<text x="' + X + '" y="' + (Y - RR - 5) + '" font-size="9" text-anchor="middle" fill="var(--faint)" font-family="monospace">N</text>';
      for (var sv = 0; sv < 9; sv++) {
        var a0 = r() * 6.283, el = .15 + r() * .8, trail = '';
        for (var st = 0; st < 6; st++) { var aa = a0 - st * .09, rr2 = RR * (1 - el + st * .03); trail += (st ? ' L' : 'M') + (X + rr2 * Math.sin(aa)).toFixed(1) + ' ' + (Y - rr2 * Math.cos(aa)).toFixed(1); }
        var px0 = X + RR * (1 - el) * Math.sin(a0), py0 = Y - RR * (1 - el) * Math.cos(a0), col = sv % 3 === 0 ? '#a78bfa' : 'var(--accent)';
        g += '<path d="' + trail + '" fill="none" stroke="' + col + '" stroke-opacity=".45" stroke-width="1.5"/>';
        g += '<circle cx="' + px0.toFixed(1) + '" cy="' + py0.toFixed(1) + '" r="4.5" fill="' + col + '"/>';
      }
    } else if (style === 'orbit') {
      // 地球 + 倾斜轨道 + 卫星
      g += '<circle cx="160" cy="112" r="46" fill="var(--accent)" fill-opacity=".12" stroke="var(--accent)" stroke-opacity=".5"/>';
      g += '<ellipse cx="160" cy="112" rx="46" ry="14" fill="none" stroke="var(--accent)" stroke-opacity=".25"/>';
      g += '<line x1="160" y1="66" x2="160" y2="158" stroke="var(--accent)" stroke-opacity=".2"/>';
      [[110, 34, -18], [128, 46, 24], [146, 30, 8]].forEach(function (o, k) {
        g += '<ellipse cx="160" cy="112" rx="' + o[0] + '" ry="' + o[1] + '" transform="rotate(' + o[2] + ' 160 112)" fill="none" stroke="' + (k === 2 ? '#fbbf24' : k ? '#a78bfa' : 'var(--accent)') + '" stroke-opacity=".55" stroke-dasharray="' + (k === 2 ? '3 4' : '0') + '"/>';
        var ang = r() * 6.283, sx = o[0] * Math.cos(ang), sy = o[1] * Math.sin(ang), rot = o[2] * Math.PI / 180;
        g += '<rect x="' + (160 + sx * Math.cos(rot) - sy * Math.sin(rot) - 4).toFixed(1) + '" y="' + (112 + sx * Math.sin(rot) + sy * Math.cos(rot) - 4).toFixed(1) + '" width="8" height="8" fill="' + (k === 2 ? '#fbbf24' : k ? '#a78bfa' : 'var(--accent)') + '"/>';
      });
    } else if (style === 'spectrum') {
      // 捕获：码相位-多普勒 二维相关峰
      for (var row2 = 0; row2 < 14; row2++) {
        var dd = '', base = 168 - row2 * 9;
        for (var xx = 0; xx <= 60; xx++) {
          var X2 = 30 + xx * 4 + row2 * 3, dx2 = (xx - 34) / 3.2, dy2 = (row2 - 6) / 1.8;
          var peak = 86 * Math.exp(-(dx2 * dx2 + dy2 * dy2) / 2), noise = r() * 7;
          dd += (xx ? ' L' : 'M') + X2.toFixed(1) + ' ' + (base - peak - noise).toFixed(1);
        }
        g += '<path d="' + dd + '" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-opacity="' + (.25 + row2 * .05).toFixed(2) + '"/>';
      }
    } else if (style === 'scatter') {
      // 定位误差散点 + CEP 圆
      g += '<line x1="160" y1="16" x2="160" y2="184" stroke="var(--accent)" stroke-opacity=".2"/><line x1="40" y1="100" x2="280" y2="100" stroke="var(--accent)" stroke-opacity=".2"/>';
      for (var q2 = 0; q2 < 140; q2++) {
        var u1 = Math.max(1e-6, r()), u2 = r(), rad = Math.sqrt(-2 * Math.log(u1)), th = 6.283 * u2;
        var ex = rad * Math.cos(th) * 22, ey = rad * Math.sin(th) * 15;
        g += '<circle cx="' + (160 + ex).toFixed(1) + '" cy="' + (100 + ey).toFixed(1) + '" r="1.8" fill="var(--accent)" fill-opacity=".55"/>';
      }
      g += '<ellipse cx="160" cy="100" rx="26" ry="18" fill="none" stroke="#fbbf24" stroke-dasharray="4 3"/><ellipse cx="160" cy="100" rx="52" ry="36" fill="none" stroke="#a78bfa" stroke-opacity=".7" stroke-dasharray="4 3"/>';
      g += '<text x="190" y="72" font-size="9" fill="#fbbf24" font-family="monospace">CEP50</text>';
    } else { // wave
      for (var w = 0; w < 6; w++) {
        var d = 'M0 ' + (60 + w * 18);
        for (var x = 0; x <= 320; x += 20) d += ' L' + x + ' ' + (60 + w * 18 + Math.sin(x / 38 + w * .9) * (16 - w * 2)).toFixed(1);
        g += '<path d="' + d + '" fill="none" stroke="var(--accent)" stroke-width="2.2" opacity="' + (.85 - w * .13).toFixed(2) + '"/>';
      }
    }
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + bg + g + '</svg>';
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- 侧栏 ---------- */
  function renderSidebar() {
    var av = S.avatar
      ? '<div class="avatar"><img src="' + esc(S.avatar) + '" alt="' + esc(S.name) + '"></div>'
      : '<div class="avatar" aria-hidden="true"><span>' + esc(initials(S.name)) + '</span></div>';
    var meta = '';
    if (S.location) meta += '<li>' + icon('pin') + '<span>' + esc(S.location) + '</span></li>';
    if (S.affiliation) meta += '<li>' + icon('org') + '<span>' + esc(S.affiliation) + '</span></li>';
    var links = (S.links || []).map(function (l) {
      var shown = /^mailto:/.test(l.href) ? l.href.replace(/^mailto:/, '') : '';
      return '<li><a href="' + esc(l.href) + '"' + (/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '') +
        (shown ? ' data-href="' + esc(shown) + '"' : '') + '>' + icon(l.icon) + '<span>' + esc(l.label) + '</span></a></li>';
    }).join('');
    $('#sidebar').innerHTML = av +
      '<div><h1 class="side-name">' + esc(S.name) + '</h1>' + (S.nameAlt ? '<p class="side-alt">' + esc(S.nameAlt) + '</p>' : '') + '</div>' +
      (S.headline ? '<p class="side-headline">' + S.headline + '</p>' : '') +
      '<ul class="side-list">' + meta + (meta && links ? '<li class="side-sep" aria-hidden="true"></li>' : '') + links + '</ul>';
  }

  /* ---------- 各板块 ---------- */
  function section(id, emoji, title, body, extraClass, sub) {
    return '<section class="card ' + (extraClass || '') + '" id="' + id + '" data-title="' + esc(title) + '">' +
      (title ? '<h2><span class="emoji" aria-hidden="true">' + emoji + '</span>' + esc(title) + (sub ? '<small>' + sub + '</small>' : '') + '</h2>' : '') +
      body + '</section>';
  }
  function entries(list) {
    return '<div class="entries">' + list.map(function (e) {
      var logo = e.logo ? '<img src="' + esc(e.logo) + '" alt="">' : esc(plain(e.org).slice(0, 1));
      var org = e.url && e.url !== '#' ? '<a class="entry-org" href="' + esc(e.url) + '" target="_blank" rel="noopener">' + e.org + '</a>' : '<span class="entry-org">' + e.org + '</span>';
      return '<div class="entry"><div class="logo">' + logo + '</div><div>' +
        '<div class="entry-head">' + org + '<span class="entry-date">' + esc(e.date) + '</span></div>' +
        (e.role ? '<div class="entry-role">' + e.role + '</div>' : '') +
        (e.note ? '<div class="entry-note">' + e.note + '</div>' : '') +
        (has(e.points) ? '<ul>' + e.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' : '') +
        '</div></div>';
    }).join('') + '</div>';
  }
  function works(list, kind) {
    return '<div class="works">' + list.map(function (w, i) {
      var media = w.image ? '<img src="' + esc(w.image) + '" alt="" loading="lazy">' : thumbSVG(w.thumbStyle || 'wave', w.title);
      var firstLink = has(w.links) ? w.links[0].href : '';
      var thumb = '<div class="thumb">' + (w.badge ? '<span class="badge' + (i === 0 ? ' hot' : '') + '">' + esc(w.badge) + '</span>' : '') +
        (firstLink && firstLink !== '#' ? '<a href="' + esc(firstLink) + '" target="_blank" rel="noopener" aria-label="' + esc(plain(w.title)) + '" style="background:none">' + media + '</a>' : media) + '</div>';
      var meta = '';
      if (w.venue) meta += w.venueUrl && w.venueUrl !== '#' ? '<a class="venue" href="' + esc(w.venueUrl) + '">' + esc(w.venue) + '</a>' : '<span class="venue">' + esc(w.venue) + '</span>';
      (w.links || []).forEach(function (l) {
        meta += '<a class="pill" href="' + esc(l.href) + '"' + (/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label) + icon('arrow') + '</a>';
      });
      (w.tags || []).forEach(function (t) { meta += '<span class="tag">' + esc(t) + '</span>'; });
      return '<article class="work">' + thumb + '<div>' +
        '<h3>' + w.title + '</h3>' +
        (meta ? '<div class="work-meta">' + meta + '</div>' : '') +
        (w.authors ? '<div class="authors">' + w.authors + '</div>' : '') +
        (has(w.points) ? '<ul>' + w.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' : '') +
        '</div></article>';
    }).join('') + '</div>';
  }

  function renderContent() {
    var html = '';
    if (has(S.about)) html += '<section class="card about" id="about" data-title="About">' +
      S.about.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</section>';
    if (has(S.news)) html += section('news', '📰', 'News', '<ul class="news">' + S.news.map(function (n) { return '<li><time>' + esc(n.date) + '</time><span>' + n.text + '</span></li>'; }).join('') + '</ul>');
    if (has(S.education) || has(S.experience)) {
      var cols = '';
      if (has(S.education)) cols += '<div><h2><span class="emoji" aria-hidden="true">🎓</span>Education</h2>' + entries(S.education) + '</div>';
      if (has(S.experience)) cols += '<div><h2><span class="emoji" aria-hidden="true">💼</span>Experience</h2>' + entries(S.experience) + '</div>';
      html += '<section class="card" id="resume" data-title="Experience"><div class="' + (has(S.education) && has(S.experience) ? 'two-col' : '') + '">' + cols + '</div></section>';
    }
    if (has(S.projects)) html += section('projects', '🛠️', 'Projects', works(S.projects, 'project'));
    if (has(S.publications)) html += section('publications', '📝', 'Publications', works(S.publications, 'pub'), '', S.pubNote ? '(' + esc(S.pubNote) + ')' : '');
    if (has(S.skills)) html += section('skills', '🧰', 'Skills', '<dl class="skills">' + S.skills.map(function (s) {
      return '<div class="skill-row"><dt>' + esc(s.group) + '</dt><dd>' + s.items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</dd></div>';
    }).join('') + '</dl>');
    if (has(S.honors)) html += section('honors', '🏆', 'Honors & Awards', '<ul class="honors">' + S.honors.map(function (h) { return '<li><time>' + esc(h.date) + '</time><span>' + h.text + '</span></li>'; }).join('') + '</ul>');
    $('#content').innerHTML = html;

    $('#nav').innerHTML = Array.prototype.map.call(document.querySelectorAll('.card[id]'), function (c) {
      return '<a href="#' + c.id + '" data-id="' + c.id + '">' + esc(c.dataset.title) + '</a>';
    }).join('');
    $('#footer').innerHTML = '© ' + new Date().getFullYear() + ' ' + esc(S.name) + (S.updated ? ' · Last updated ' + esc(S.updated) : '');
    document.title = plain(S.name) + (S.nameAlt ? ' (' + plain(S.nameAlt) + ')' : '') + ' · Homepage';
  }

  /* ---------- 交互：入场动画 / 导航高亮 / 主题 / 打印 ---------- */
  function setupReveal() {
    var cards = document.querySelectorAll('.card');
    if (!('IntersectionObserver' in window)) { cards.forEach(function (c) { c.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    cards.forEach(function (c, i) { c.style.transitionDelay = Math.min(i, 3) * 70 + 'ms'; io.observe(c); });
  }
  function setupScrollSpy() {
    var links = document.querySelectorAll('#nav a');
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card[id]'));
    var current = '';
    function update() {
      var line = window.innerHeight * 0.32, id = cards.length ? cards[0].id : '';
      cards.forEach(function (c) { if (c.getBoundingClientRect().top <= line) id = c.id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && cards.length) id = cards[cards.length - 1].id;
      if (id === current) return;
      current = id;
      links.forEach(function (a) {
        var on = a.dataset.id === id; a.classList.toggle('active', on);
        if (on && a.scrollIntoView) { var nav = $('#nav'); nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' }); }
      });
    }
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
  function setupTools() {
    var btnTheme = $('#btn-theme'), root = document.documentElement;
    function paint() { btnTheme.innerHTML = icon(root.dataset.theme === 'dark' ? 'sun' : 'moon'); }
    btnTheme.addEventListener('click', function () {
      var dark = root.dataset.theme !== 'dark';
      if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      paint();
    });
    paint();
    var btnPrint = $('#btn-print');
    btnPrint.innerHTML = icon('print');
    btnPrint.addEventListener('click', function () { window.print(); });
    window.addEventListener('beforeprint', function () { document.querySelectorAll('.card').forEach(function (c) { c.classList.add('in'); }); });
  }

  /* ---------- 几何连线背景 ----------
   * 漂浮的点靠近时互相连线，拼出三角形、四面体一样的几何体。鼠标也是一个点：
   * · 慢慢移动：范围内的点被拉过来，跟着鼠标走
   * · 甩得太快：点跟不上，超出 REACH 就脱落
   * · 静止不动：点停在 RING 附近聚成一圈，像蒲公英，一动就散 */
  function setupField(canvas) {
    // 想调效果改这里
    var AREA = 15000;     // 每多少平方像素放一个点，越小越密
    var MAX_NODES = 100;  // 点数上限
    var LINK = 120;       // 点与点的连线距离
    var REACH = 140;      // 鼠标的吸附范围
    var RING = 95;        // 蒲公英半径：点被拉到这个距离就不再靠近
    var PULL = .035;      // 吸附力度
    var MAX_HELD = 30;    // 最多同时吸附多少个点，避免聚成一团

    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, nodes = [], raf = 0, running = false, last = 0;
    var mouse = { x: 0, y: 0, active: false };
    var THEMES = {
      light: { line: '37,99,235', mouse: '124,58,237', dots: ['37,99,235', '124,58,237', '217,119,6'] },
      dark: { line: '125,190,252', mouse: '167,139,250', dots: ['56,189,248', '167,139,250', '251,191,36'] }
    };
    var LEVELS = 5, buckets = [];
    for (var b = 0; b < LEVELS; b++) buckets.push([]);

    function add() {
      var a = Math.random() * 6.283, v = .25 + Math.random() * .5, c = Math.random();
      nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
                   r: 1 + Math.random() * .9, c: c < .06 ? 2 : c < .4 ? 1 : 0, held: false });
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(20, Math.min(MAX_NODES, Math.round(W * H / AREA)));
      nodes.forEach(function (p) { p.x = Math.min(p.x, W); p.y = Math.min(p.y, H); });
      while (nodes.length < n) add();
      nodes.length = n;
    }

    function step(dt) {
      var i, p, dx, dy, d, held = 0, k = 1 - Math.pow(1 - PULL, dt);
      for (i = 0; i < nodes.length; i++) {
        p = nodes[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); } else if (p.x > W) { p.x = W; p.vx = -Math.abs(p.vx); }
        if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); } else if (p.y > H) { p.y = H; p.vy = -Math.abs(p.vy); }
        if (p.held) {
          dx = p.x - mouse.x; dy = p.y - mouse.y;
          if (!mouse.active || dx * dx + dy * dy > REACH * REACH) p.held = false; else held++;
        }
      }
      if (mouse.active) for (i = 0; i < nodes.length; i++) {
        p = nodes[i]; dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (!p.held && d < REACH && held < MAX_HELD) { p.held = true; held++; }
        if (p.held && d > RING) {
          var pull = Math.min(k, 1 - RING / d);  // 最多拉到圆圈上，不冲进圈内
          p.x -= dx * pull; p.y -= dy * pull;
        }
      }
    }

    function draw() {
      var i, j, p, q, dx, dy, d2, L2 = LINK * LINK, lv, arr;
      var theme = THEMES[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'];
      ctx.clearRect(0, 0, W, H);
      // 点与点：按亮度分档，每档只描边一次
      for (i = 0; i < nodes.length; i++) {
        p = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          q = nodes[j]; dx = p.x - q.x; dy = p.y - q.y; d2 = dx * dx + dy * dy;
          if (d2 < L2) buckets[Math.min(LEVELS - 1, Math.floor((1 - d2 / L2) * LEVELS))].push(p.x, p.y, q.x, q.y);
        }
      }
      for (lv = 0; lv < LEVELS; lv++) {
        arr = buckets[lv];
        ctx.strokeStyle = 'rgba(' + theme.line + ',' + (.06 + lv * .075).toFixed(3) + ')';
        ctx.lineWidth = .6 + lv * .12;
        ctx.beginPath();
        for (i = 0; i < arr.length; i += 4) { ctx.moveTo(arr[i], arr[i + 1]); ctx.lineTo(arr[i + 2], arr[i + 3]); }
        ctx.stroke();
        arr.length = 0;
      }
      // 鼠标 → 被吸附的点
      if (mouse.active) {
        ctx.strokeStyle = 'rgba(' + theme.mouse + ',.38)'; ctx.lineWidth = .9;
        ctx.beginPath();
        nodes.forEach(function (n) { if (n.held) { ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(n.x, n.y); } });
        ctx.stroke();
      }
      // 点
      theme.dots.forEach(function (c, ci) {
        ctx.fillStyle = 'rgba(' + c + ',.85)';
        ctx.beginPath();
        nodes.forEach(function (n) { if (n.c === ci) { var r = n.r + (n.held ? .8 : 0); ctx.moveTo(n.x + r, n.y); ctx.arc(n.x, n.y, r, 0, 6.283); } });
        ctx.fill();
      });
    }

    function frame(now) {
      if (!running) return;
      step(last ? Math.min(3, (now - last) / 16.67) : 1); last = now;
      draw();
      raf = requestAnimationFrame(frame);
    }
    function play() { cancelAnimationFrame(raf); running = true; last = 0; raf = requestAnimationFrame(frame); }
    function pause() { running = false; cancelAnimationFrame(raf); }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
    }, { passive: true });
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) mouse.active = false; });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pause(); else play();
    });
    resize();
    if (!document.hidden) play();
  }

  renderSidebar();
  renderContent();
  setupReveal();
  setupScrollSpy();
  setupTools();
  setupField(document.getElementById('field'));
})();
