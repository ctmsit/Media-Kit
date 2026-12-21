/*
 * CTMS template behavior: theme, navigation toggles, password reveal, icon sprite.
 * Load in <head> WITHOUT defer so the theme is set before first paint:
 *   <script src="assets/ctms.js"></script>
 * Theme order: ?theme=light|dark in the URL, then saved choice, then OS setting.
 * Version: ?look=standard|glass, then saved choice, then Standard. Glass styles: ctms-glass.css.
 */
(function () {
  /* Media kit version: keep in step with VERSION, README.md and CHANGELOG.md (tools/check_version.sh). */
  var KIT_VERSION = '1.1.0';
  var ISSUES_URL = 'https://github.com/ctmsit/Media-Kit/issues/new';
  var KEY = 'ctms-theme';
  var root = document.documentElement;
  var param = new URLSearchParams(location.search).get('theme');
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var os = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', param || saved || os);

  /* Version: Standard (solid) or Liquid Glass */
  var LOOK_KEY = 'ctms-look';
  var SRC = document.currentScript && document.currentScript.src;
  var lookParam = new URLSearchParams(location.search).get('look');
  var lookSaved = null;
  try { lookSaved = localStorage.getItem(LOOK_KEY); } catch (e) {}
  var look = lookParam || lookSaved || 'standard';
  /* White-label pages show the client brand; they always use the Standard surfaces. */
  var IS_WL = /\/whitelabel\//.test(location.pathname);
  if (look === 'glass' && !IS_WL) root.setAttribute('data-look', 'glass');
  /* Accessibility preferences, set in the toolbar (ctms-assist.js). Applied here, before first paint. */
  var A11Y_KEY = 'ctms-a11y';
  var A11Y_DEFAULTS = { text: 100, line: '', spacing: false, font: '', contrast: '', color: '', links: false, headings: false,
    focus: false, cursor: false, motion: false, images: false, targets: false, align: false, guide: '', captions: false, rate: 1 };
  var A11Y_FONTS = { hyperlegible: 'Atkinson+Hyperlegible:wght@400;700', dyslexia: 'Lexend:wght@400;600' };
  function readA11y() {
    var s = {}; try { s = JSON.parse(localStorage.getItem(A11Y_KEY) || '{}') || {}; } catch (e) {}
    var out = {}; Object.keys(A11Y_DEFAULTS).forEach(function (k) { out[k] = k in s ? s[k] : A11Y_DEFAULTS[k]; }); return out;
  }
  function applyA11y(s) {
    root.style.fontSize = s.text && +s.text !== 100 ? s.text + '%' : '';
    ['line', 'font', 'contrast', 'color', 'guide'].forEach(function (k) { if (s[k]) root.setAttribute('data-a11y-' + k, s[k]); else root.removeAttribute('data-a11y-' + k); });
    ['spacing', 'links', 'headings', 'focus', 'cursor', 'motion', 'images', 'targets', 'align', 'captions'].forEach(function (k) { root.classList.toggle('a11y-' + k, !!s[k]); });
    if (s.font && A11Y_FONTS[s.font] && !document.getElementById('a11y-font-' + s.font)) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'a11y-font-' + s.font;
      l.href = 'https://fonts.googleapis.com/css2?family=' + A11Y_FONTS[s.font] + '&display=swap'; document.head.appendChild(l);
    }
  }
  function saveA11y(s) { try { localStorage.setItem(A11Y_KEY, JSON.stringify(s)); } catch (e) {} applyA11y(s); }
  applyA11y(readA11y());

  if (new URLSearchParams(location.search).has('shot')) root.classList.add('is-shot'); /* screenshots: hide sample controls */
  /* Inside a frame (mobile previews, email gallery): hide the media kit bar and footer. */
  try { if (window.self !== window.top) root.classList.add('is-embed'); } catch (e) { root.classList.add('is-embed'); }
  var engines = [];

  /* Real refraction for [data-liquid] elements, only over http(s) (ES modules do not load from file://). */
  function startLiquid() {
    if (!SRC || location.protocol === 'file:' || engines.length) return;
    import(new URL('../vendor/quick-liquid/index.mjs', SRC).href).then(function (m) {
      if (root.getAttribute('data-look') !== 'glass') return;
      document.querySelectorAll('[data-liquid]').forEach(function (el) {
        engines.push(new m.LiquidGlassEngine(el, { material: 'regular', quality: 'low', refractionMode: 'auto', edgeHighlight: 0.35, specularStrength: 0.08, chromaticAberration: 0.05, bezelWidth: 16, thickness: 10, refractionStrength: 10, borderRadius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 16, appearance: root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light' }));
      });
      root.classList.add('ql-live');
    }).catch(function () {});
  }
  function stopLiquid() {
    engines.forEach(function (g) { g.destroy(); }); engines = [];
    root.classList.remove('ql-live');
  }
  function setLook(l) {
    look = l;
    try { localStorage.setItem(LOOK_KEY, l); } catch (e) {}
    var on = l === 'glass' && !IS_WL;
    if (on) root.setAttribute('data-look', 'glass'); else root.removeAttribute('data-look');
    document.querySelectorAll('[data-action="look"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-look') === l)); });
    syncViewSwitch();
    if (on) startLiquid(); else stopLiquid();
  }

  /* View switch (sample pages): CTMS | Liquid Glass | White Label || Light | Dark.
     White Label opens the matching white-label page; CTMS and Liquid Glass come back. */
  var TO_WL = { 'topbar-nav': 'site', 'sidebar-nav': 'portal', 'signin': 'signin', 'mobile': 'portal', 'mobile-app': 'portal' };
  var FROM_WL = { 'site': 'topbar-nav', 'portal': 'sidebar-nav', 'signin': 'signin', 'index': 'index' };
  function pageName() { var m = location.pathname.match(/([^\/]+)\.html$/); return m ? m[1] : 'index'; }
  function templatesUrl(rel) { return SRC ? new URL('../' + rel, SRC).href : rel; }
  function setView(v) {
    if (v === 'whitelabel') {
      if (!IS_WL) location.href = templatesUrl('whitelabel/' + (TO_WL[pageName()] || 'index') + '.html');
      return;
    }
    if (IS_WL) {
      try { localStorage.setItem(LOOK_KEY, v === 'glass' ? 'glass' : 'standard'); } catch (e) {}
      location.href = templatesUrl((FROM_WL[pageName()] || 'index') + '.html');
      return;
    }
    setLook(v === 'glass' ? 'glass' : 'standard');
  }
  function syncViewSwitch() {
    var view = IS_WL ? 'whitelabel' : (look === 'glass' ? 'glass' : 'ctms');
    var theme = root.getAttribute('data-theme');
    document.querySelectorAll('[data-action="view"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === view)); });
    document.querySelectorAll('[data-action="view-theme"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-theme') === theme)); });
  }

  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    if (typeof engines !== 'undefined' && engines.length) { stopLiquid(); startLiquid(); }
    if (typeof syncViewSwitch === 'function' && document.body) syncViewSwitch();
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      if (b.textContent.trim()) { b.removeAttribute('aria-label'); return; } /* visible text is the name (WCAG 2.5.3) */
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  /* Feather-style 24px stroke icons, MIT licensed shapes redrawn for this kit. */
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M14 5v14" stroke-dasharray="2 2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M17.9 17.9A10 10 0 0 1 12 19c-6.5 0-10-7-10-7a18 18 0 0 1 4.1-5M9.9 5.2A9 9 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    'wifi-off': '<path d="M12 20h.01M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2.2-1.6M2 8.8a15 15 0 0 1 4.2-2.7M22 8.8A15 15 0 0 0 10.7 5M2 2l20 20"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/>',
    cloud: '<path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
    tick: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>'
  };

  function injectSprite() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">';
    Object.keys(ICONS).forEach(function (k) {
      s += '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>';
    });
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  }

  function dur(name) {
    var v = getComputedStyle(root).getPropertyValue(name).trim();
    var ms = parseFloat(v) || 0;
    if (/calc/.test(v) || !ms) { var probe = document.createElement('div'); probe.style.transitionDuration = 'var(' + name + ')'; document.body.appendChild(probe); ms = parseFloat(getComputedStyle(probe).transitionDuration) * 1000; probe.remove(); }
    return ms;
  }
  function closeDialog(d) {
    if (!d || !d.open) return;
    d.classList.add('is-closing');
    setTimeout(function () { d.classList.remove('is-closing'); d.close(); }, dur('--dur-fast'));
  }
  /* Toast: CTMS.toast('Saved') */
  function toast(msg) {
    var stack = document.querySelector('.toast-stack');
    if (!stack) { stack = document.createElement('div'); stack.className = 'toast-stack'; stack.setAttribute('role', 'status'); stack.setAttribute('aria-live', 'polite'); document.body.appendChild(stack); }
    var t = document.createElement('div');
    t.className = 'toast-item';
    t.innerHTML = '<svg><use href="#i-check"/></svg><span></span><button class="icon-btn" aria-label="Dismiss" style="width:28px;height:28px"><svg style="width:16px;height:16px"><use href="#i-close"/></svg></button>';
    t.querySelector('span').textContent = msg;
    function leave() { t.classList.add('is-leaving'); setTimeout(function () { t.remove(); }, dur('--dur-base')); }
    t.querySelector('button').onclick = leave;
    stack.appendChild(t);
    setTimeout(leave, 4000);
  }
  window.CTMS = { toast: toast, closeDialog: closeDialog, version: KIT_VERSION, src: SRC,
    a11y: { read: readA11y, save: saveA11y, apply: applyA11y, defaults: A11Y_DEFAULTS },
    reportIssue: function (type) { reportIssue(type); } };

  /* ---- Footer: Report Issue - vX.Y.Z (same pattern as Teams Hub) ---- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function modal(id, title, body, actions) {
    var d = document.getElementById(id);
    if (d) d.remove();
    d = document.createElement('dialog');
    d.className = 'dialog'; d.id = id; d.setAttribute('aria-labelledby', id + '-t');
    d.innerHTML = '<div class="dialog-body stack"><h3 id="' + id + '-t">' + esc(title) + '</h3>' + body + '</div><div class="dialog-actions">' + actions + '</div>';
    document.body.appendChild(d);
    d.addEventListener('cancel', function (e) { e.preventDefault(); closeDialog(d); });
    d.addEventListener('click', function (e) { if (e.target === d) closeDialog(d); });
    d.showModal();
    return d;
  }
  function currentView() { return IS_WL ? 'White Label' : (look === 'glass' ? 'Liquid Glass' : 'CTMS'); }
  function pagePath() { var p = location.pathname; var i = p.indexOf('/templates/'); return i >= 0 ? p.slice(i + 1) : p; }
  function reportIssue(preset) {
    var types = ['Bug', 'Accessibility', 'Feature', 'Improvement', 'Question', 'Other'];
    var d = modal('kit-report', 'Report Issue - v' + KIT_VERSION,
      '<div class="kit-support-prefill"><div><span>Version</span><strong>v' + KIT_VERSION + '</strong></div><div><span>Page</span><strong>' + esc(pagePath()) + '</strong></div><div><span>View</span><strong>' + currentView() + ', ' + root.getAttribute('data-theme') + '</strong></div></div>' +
      '<div class="field"><label class="label" for="kit-type">Type</label><select class="select" id="kit-type">' + types.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label class="label" for="kit-summary">Summary</label><input class="input" id="kit-summary" maxlength="160" required></div>' +
      '<div class="field"><label class="label" for="kit-details">Details</label><textarea class="textarea" id="kit-details" rows="6" placeholder="What did you expect, and what happened?"></textarea></div>' +
      '<p class="hint" style="margin:0">Opens a prefilled issue on GitHub. Sign in to GitHub to submit it.</p>',
      '<button type="button" class="btn btn-secondary" data-action="dialog-close">Cancel</button><button type="button" class="btn" id="kit-send">Open issue on GitHub</button>');
    /* Error pages: carry the reference ID into the report. */
    var ref = document.querySelector('[data-error-ref]:not([hidden]) code');
    if (ref) d.querySelector('#kit-details').value = 'Reference: ' + ref.textContent + '\n\n';
    if (typeof preset === 'string') d.querySelector('#kit-type').value = preset;
    var sum = d.querySelector('#kit-summary'); sum.focus();
    d.querySelector('#kit-send').onclick = function () {
      if (!sum.value.trim()) { sum.focus(); sum.setAttribute('aria-invalid', 'true'); return; }
      var type = d.querySelector('#kit-type').value;
      var body = '**Type:** ' + type + '\n**Version:** v' + KIT_VERSION + '\n**Page:** ' + pagePath() + '\n**View:** ' + currentView() + ', ' + root.getAttribute('data-theme') + '\n**Browser:** ' + navigator.userAgent + '\n\n' + d.querySelector('#kit-details').value;
      window.open(ISSUES_URL + '?title=' + encodeURIComponent('[' + type + '] ' + sum.value.trim()) + '&labels=' + encodeURIComponent(type.toLowerCase()) + '&body=' + encodeURIComponent(body), '_blank', 'noopener');
      closeDialog(d);
    };
  }
  function mdToHtml(md) {
    var out = [], list = false;
    md.split('\n').forEach(function (line) {
      var l = esc(line).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2">$1</a>').replace(/(^|\s)(https:\/\/[^\s<]+)/g, '$1<a href="$2">$2</a>');
      if (/^- /.test(line)) { if (!list) { out.push('<ul>'); list = true; } out.push('<li>' + l.slice(2) + '</li>'); return; }
      if (list) { out.push('</ul>'); list = false; }
      if (/^## /.test(line)) out.push('<h2>' + l.slice(3) + '</h2>');
      else if (/^# /.test(line)) return;
      else if (line.trim()) out.push('<p>' + l + '</p>');
    });
    if (list) out.push('</ul>');
    return out.join('');
  }
  function changelog() {
    var d = modal('kit-changelog', 'Changelog - v' + KIT_VERSION, '<div class="kit-changelog"><p class="muted">Loading…</p></div>',
      '<a class="btn btn-secondary" href="https://github.com/ctmsit/Media-Kit/blob/main/CHANGELOG.md">Open on GitHub</a><button type="button" class="btn" data-action="dialog-close">Close</button>');
    var box = d.querySelector('.kit-changelog');
    fetch(SRC ? new URL('../../CHANGELOG.md', SRC).href : 'CHANGELOG.md').then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (t) { box.innerHTML = mdToHtml(t); })
      .catch(function () { box.innerHTML = '<p>The changelog loads when the site is served over http. <a href="https://github.com/ctmsit/Media-Kit/blob/main/CHANGELOG.md">Read it on GitHub</a>.</p>'; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    injectSprite();
    document.querySelectorAll('dialog').forEach(function (d) {
      d.addEventListener('cancel', function (e) { e.preventDefault(); closeDialog(d); });
      d.addEventListener('click', function (e) { if (e.target === d) closeDialog(d); });
    });
    setTheme(root.getAttribute('data-theme'));
    setLook(look);
    document.querySelectorAll('[data-kit-version]').forEach(function (el) { el.textContent = KIT_VERSION; });
    /* Help widgets: accessibility (bottom left), help search and AI chat (bottom right). Opt out with <html data-assist="off">. */
    if (SRC && root.getAttribute('data-assist') !== 'off') {
      var v = '?v=' + KIT_VERSION;
      if (!document.querySelector('link[href*="ctms-assist.css"]')) {
      var al = document.createElement('link'); al.rel = 'stylesheet'; al.href = new URL('ctms-assist.css' + v, SRC).href; document.head.appendChild(al); }
      var as = document.createElement('script'); as.src = new URL('ctms-assist.js' + v, SRC).href; as.defer = true; document.head.appendChild(as);
    }

    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-action]');
      if (!t) return;
      var a = t.getAttribute('data-action');
      var app = document.querySelector('.app');
      if (a === 'dialog-open') { var dlg = document.getElementById(t.getAttribute('data-target')); if (dlg) { dlg.showModal(); var f = dlg.querySelector('input, [autofocus]'); if (f) f.focus(); } }
      if (a === 'dialog-close') closeDialog(t.closest('dialog'));
      if (a === 'toast') toast(t.getAttribute('data-message') || 'Saved');
      if (a === 'popover') {
        var pop = document.getElementById(t.getAttribute('aria-controls'));
        var show = pop.hidden;
        pop.hidden = !show; t.setAttribute('aria-expanded', String(show));
      }
      if (a === 'look') setLook(t.getAttribute('data-look'));
      if (a === 'report-issue') reportIssue();
      if (a === 'changelog') changelog();
      if (a === 'view') setView(t.getAttribute('data-view'));
      if (a === 'view-theme') setTheme(t.getAttribute('data-set-theme'));
      if (a === 'theme') setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      if (a === 'collapse' && app) {
        var c = app.classList.toggle('is-collapsed');
        t.setAttribute('aria-expanded', String(!c));
      }
      if (a === 'nav-open' && app) app.classList.add('nav-open');
      if (a === 'nav-close' && app) app.classList.remove('nav-open');
      if (a === 'mobile-menu') {
        var m = document.getElementById(t.getAttribute('aria-controls'));
        var open = m.classList.toggle('is-open');
        t.setAttribute('aria-expanded', String(open));
        t.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
      }
      if (a === 'reveal') {
        var input = document.getElementById(t.getAttribute('aria-controls'));
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        t.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        t.querySelector('use').setAttribute('href', show ? '#i-eye-off' : '#i-eye');
      }
      if (a === 'step') {
        e.preventDefault();
        var target = t.getAttribute('data-target');
        document.querySelectorAll('[data-step]').forEach(function (s) {
          s.hidden = s.getAttribute('data-step') !== target;
        });
        var first = document.querySelector('[data-step="' + target + '"] input');
        if (first) first.focus();
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        var pal = document.querySelector('dialog.palette');
        if (pal) { e.preventDefault(); pal.showModal(); var pi = pal.querySelector('input'); if (pi) pi.focus(); }
      }
      if (e.key === 'Escape') {
        document.querySelectorAll('.popover:not([hidden])').forEach(function (p) { p.hidden = true; });
        var app = document.querySelector('.app.nav-open');
        if (app) app.classList.remove('nav-open');
      }
    });

    /* Tabs with a sliding indicator: <div class="tabs" data-tabs role="tablist"> with
       <a class="tab" role="tab" aria-controls="panel-id">; panels use class="tab-panel" */
    function placeIndicator(tabs) {
      var sel = tabs.querySelector('.tab[aria-selected="true"]'), ind = tabs.querySelector('.tab-indicator');
      if (!sel || !ind) return;
      ind.style.width = sel.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + (sel.offsetLeft - tabs.scrollLeft) + 'px)';
    }
    document.querySelectorAll('.tabs[data-tabs]').forEach(function (tabs) {
      var ind = document.createElement('span');
      ind.className = 'tab-indicator'; ind.setAttribute('aria-hidden', 'true');
      tabs.appendChild(ind); tabs.classList.add('has-indicator');
      requestAnimationFrame(function () { placeIndicator(tabs); });
      tabs.addEventListener('click', function (e) {
        var t = e.target.closest('.tab'); if (!t) return;
        e.preventDefault();
        tabs.querySelectorAll('.tab').forEach(function (x) {
          var on = x === t;
          x.setAttribute('aria-selected', String(on));
          var panel = x.getAttribute('aria-controls') && document.getElementById(x.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
        placeIndicator(tabs);
      });
      window.addEventListener('resize', function () { placeIndicator(tabs); });
    });

    /* Images fade in once loaded: <img class="img-fade"> */
    document.querySelectorAll('img.img-fade').forEach(function (img) {
      function done() { img.classList.add('is-loaded'); }
      if (img.complete && img.naturalWidth) done(); else img.addEventListener('load', done);
    });

    /* One-time-code inputs: auto-advance and paste support */
    var otp = document.querySelectorAll('.otp input');
    otp.forEach(function (inp, i) {
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
        if (inp.value && otp[i + 1]) otp[i + 1].focus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && otp[i - 1]) otp[i - 1].focus();
      });
      inp.addEventListener('paste', function (e) {
        var d = (e.clipboardData.getData('text') || '').replace(/\D/g, '');
        if (!d) return;
        e.preventDefault();
        otp.forEach(function (o, j) { o.value = d[j] || ''; });
        (otp[Math.min(d.length, otp.length) - 1] || inp).focus();
      });
    });
  });
})();
