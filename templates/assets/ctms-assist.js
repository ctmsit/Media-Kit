/*
 * CTMS help widgets. Loaded by ctms.js on every page (opt out: <html data-assist="off">).
 *   Bottom left:  Accessibility toolbar (Alt + A)
 *   Bottom right: Help search with on-page highlight and walkthroughs (/), Ask AI chat and ticket lookup (Alt + C)
 * Content comes from help/help-wiki.json. Chat replies here are demo replies: connect a real backend in an app.
 * API: CTMSAssist.open('a11y'|'help'|'chat'), .close(), .startTour(id), .showArticle(id), .mountChat(el), .mountA11y(el)
 */
(function () {
  'use strict';
  if (window.CTMSAssist) return;
  var root = document.documentElement;
  var SRC = document.currentScript && document.currentScript.src;
  var BASE = new URL('../', SRC || location.href);
  var CT = window.CTMS || {};
  var A = CT.a11y;
  var uid = 0;
  var ICONS = {"accessibility":"<path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"/><path d=\"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13\"/><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"/><path d=\"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5\"/><circle cx=\"16\" cy=\"4\" r=\"1\" fill=\"currentColor\"/>","message-circle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>","search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","bold":"<path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>","italic":"<line x1=\"19\" x2=\"10\" y1=\"4\" y2=\"4\"/><line x1=\"14\" x2=\"5\" y1=\"20\" y2=\"20\"/><line x1=\"15\" x2=\"9\" y1=\"4\" y2=\"20\"/>","underline":"<path d=\"M6 4v6a6 6 0 0 0 12 0V4\"/><line x1=\"4\" x2=\"20\" y1=\"20\" y2=\"20\"/>","strikethrough":"<path d=\"M16 4H9a3 3 0 0 0-2.83 4\"/><path d=\"M14 12a4 4 0 0 1 0 8H6\"/><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/>","list":"<path d=\"M3 5h.01\"/><path d=\"M3 12h.01\"/><path d=\"M3 19h.01\"/><path d=\"M8 5h13\"/><path d=\"M8 12h13\"/><path d=\"M8 19h13\"/>","list-ordered":"<path d=\"M11 5h10\"/><path d=\"M11 12h10\"/><path d=\"M11 19h10\"/><path d=\"M4 4h1v5\"/><path d=\"M4 9h2\"/><path d=\"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02\"/>","highlighter":"<path d=\"m9 11-6 6v3h9l3-3\"/><path d=\"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4\"/>","baseline":"<path d=\"M4 20h16\"/><path d=\"m6 16 6-12 6 12\"/><path d=\"M8 12h8\"/>","a-large-small":"<path d=\"m15 16 2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16\"/><path d=\"M15.697 14h5.606\"/><path d=\"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16\"/><path d=\"M3.304 13h6.392\"/>","quote":"<path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\"/><path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\"/>","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\"/><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\"/><path d=\"m9 15 6-6\"/>","code-xml":"<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>","ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","trash-2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","pen-line":"<path d=\"M13 21h8\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/>","face-slightly-smiling":"<path d=\"M15 10V9\"/><path d=\"M16.472 15a6 6 0 0 1-8.943 0\"/><path d=\"M9 10V9\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","paperclip":"<path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\"/>","at-sign":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","send-horizontal":"<path d=\"M22 12H6\"/><path d=\"M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z\"/>","minimize-2":"<path d=\"m14 10 7-7\"/><path d=\"M20 10h-6V4\"/><path d=\"m3 21 7-7\"/><path d=\"M4 14h6v6\"/>","maximize-2":"<path d=\"M15 3h6v6\"/><path d=\"m21 3-7 7\"/><path d=\"m3 21 7-7\"/><path d=\"M9 21H3v-6\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","volume-2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>","contrast":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 18a6 6 0 0 0 0-12z\"/>","type":"<path d=\"M12 4v16\"/><path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\"/><path d=\"M9 20h6\"/>","mouse-pointer-2":"<path d=\"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z\"/>","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","keyboard":"<path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/>","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/>","image-off":"<line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"/><path d=\"M10.41 10.41a2 2 0 1 1-2.83-2.83\"/><line x1=\"13.5\" x2=\"6\" y1=\"13.5\" y2=\"21\"/><line x1=\"18\" x2=\"21\" y1=\"12\" y2=\"15\"/><path d=\"M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59\"/><path d=\"M21 15V5a2 2 0 0 0-2-2H9\"/>","circle-help":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\"/><path d=\"M12 17h.01\"/>","book-open":"<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>","bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","ticket":"<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","chevron-right":"<path d=\"m9 18 6-6-6-6\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","thumbs-up":"<path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88\"/><path d=\"M7 10v12\"/>","thumbs-down":"<path d=\"M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88\"/><path d=\"M17 14V2\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","scan-text":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 8h8\"/><path d=\"M7 12h10\"/><path d=\"M7 16h6\"/>","a-arrow-up":"<path d=\"m14 11 4-4 4 4\"/><path d=\"M18 16V7\"/><path d=\"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16\"/><path d=\"M3.304 13h6.392\"/>","a-arrow-down":"<path d=\"m14 12 4 4 4-4\"/><path d=\"M18 16V7\"/><path d=\"m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16\"/><path d=\"M3.304 13h6.392\"/>","whole-word":"<circle cx=\"7\" cy=\"12\" r=\"3\"/><path d=\"M10 9v6\"/><circle cx=\"17\" cy=\"12\" r=\"3\"/><path d=\"M14 7v8\"/><path d=\"M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1\"/>","unfold-vertical":"<path d=\"M10 12H8\"/><path d=\"M12 16v6\"/><path d=\"M12 2v6\"/><path d=\"M16 12h-2\"/><path d=\"M22 12h-2\"/><path d=\"M4 12H2\"/><path d=\"m9 19 3 3 3-3\"/><path d=\"m9 5 3-3 3 3\"/>","link-2":"<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>","focus":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/>","film":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 3v18\"/><path d=\"M3 7.5h4\"/><path d=\"M3 12h18\"/><path d=\"M3 16.5h4\"/><path d=\"M17 3v18\"/><path d=\"M17 7.5h4\"/><path d=\"M17 16.5h4\"/>","list-checks":"<path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/>","text-cursor-input":"<path d=\"M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6\"/><path d=\"M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7\"/><path d=\"M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1\"/><path d=\"M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1\"/><path d=\"M9 6v12\"/>","align-left":"<path d=\"M21 5H3\"/><path d=\"M15 12H3\"/><path d=\"M17 19H3\"/>","pause-circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"10\" x2=\"10\" y1=\"15\" y2=\"9\"/><line x1=\"14\" x2=\"14\" y1=\"15\" y2=\"9\"/>","hand":"<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"/><path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>","captions":"<rect width=\"18\" height=\"14\" x=\"3\" y=\"5\" rx=\"2\" ry=\"2\"/><path d=\"M7 15h4m4 0h2M7 11h2m4 0h4\"/>","languages":"<path d=\"m5 8 6 6\"/><path d=\"m4 14 6-6 2-3\"/><path d=\"M2 5h12\"/><path d=\"M7 2h1\"/><path d=\"m22 22-5-10-5 10\"/><path d=\"M14 18h6\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","square-pen":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>","rotate-ccw-clock":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/>","log-in":"<path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/>"};

  /* ---------------------------------------------------------------- helpers */
  function ic(n) { return '<svg class="ia-ic" aria-hidden="true" focusable="false"><use href="#ia-' + n + '"/></svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function url(rel) { return new URL(rel, BASE).href; }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function isMobile() { return matchMedia('(max-width: 640px)').matches; }
  function reduced() { return root.classList.contains('a11y-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function visible(n) { if (!n) return false; var r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(n).visibility !== 'hidden'; }
  function toast(m) { if (CT.toast) CT.toast(m); }
  var live;
  function announce(msg) { if (!live) return; live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30); }
  function currentFile() { var p = location.pathname; var i = p.indexOf('/templates/'); return i >= 0 ? p.slice(i + 11) : p.split('/').pop(); }
  function onPage(page) { if (!page) return true; var f = page.split('?')[0]; return currentFile() === f || (f === 'index.html' && currentFile() === ''); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function markText(text, q) {
    var t = esc(text); if (!q) return t;
    var words = q.trim().split(/\s+/).filter(function (w) { return w.length > 1; }).map(escRe);
    if (!words.length) return t;
    return t.replace(new RegExp('(' + words.join('|') + ')', 'gi'), '<mark>$1</mark>');
  }

  /* Safe markdown for chat and help: escape first, then format.
     **bold** *italic* ++underline++ ~~strike~~ ==highlight== `code` ```block``` > quote, - and 1. lists,
     ### heading, [text](https://...), {red}color{/red} (red, blue, green, amber), ^^bigger^^ */
  function inline(s) {
    var codes = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) {
      var ok = /^(https?:|mailto:|tel:|#|[a-z0-9_\-./]+\.html)/i.test(u.replace(/&amp;/g, '&'));
      return ok ? '<a href="' + u + '"' + (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>' : t;
    });
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\+\+(.+?)\+\+/g, '<u>$1</u>')
      .replace(/~~(.+?)~~/g, '<s>$1</s>')
      .replace(/==(.+?)==/g, '<mark>$1</mark>')
      .replace(/\^\^(.+?)\^\^/g, '<span class="big">$1</span>')
      .replace(/\{(red|blue|green|amber)\}(.+?)\{\/\1\}/g, '<span class="c-$1">$2</span>')
      .replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/(^|[^_\w])_(?!\s)(.+?)_(?!\w)/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + codes[+i] + '</code>'; });
  }
  function md(src) {
    var lines = esc(src).split('\n'), out = [], i = 0, para = [];
    function flush() { if (para.length) { out.push('<p>' + inline(para.join('<br>')) + '</p>'); para = []; } }
    while (i < lines.length) {
      var l = lines[i];
      if (/^```/.test(l)) { flush(); var buf = []; i++; while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]); i++; out.push('<pre><code>' + buf.join('\n') + '</code></pre>'); continue; }
      if (/^#{1,4}\s/.test(l)) { flush(); out.push('<h4>' + inline(l.replace(/^#+\s/, '')) + '</h4>'); i++; continue; }
      if (/^&gt;\s?/.test(l)) { flush(); var q = []; while (i < lines.length && /^&gt;\s?/.test(lines[i])) q.push(lines[i++].replace(/^&gt;\s?/, '')); out.push('<blockquote>' + inline(q.join('<br>')) + '</blockquote>'); continue; }
      if (/^\s*[-*]\s/.test(l)) { flush(); var u = []; while (i < lines.length && /^\s*[-*]\s/.test(lines[i])) u.push('<li>' + inline(lines[i++].replace(/^\s*[-*]\s/, '')) + '</li>'); out.push('<ul>' + u.join('') + '</ul>'); continue; }
      if (/^\s*\d+[.)]\s/.test(l)) { flush(); var o = []; while (i < lines.length && /^\s*\d+[.)]\s/.test(lines[i])) o.push('<li>' + inline(lines[i++].replace(/^\s*\d+[.)]\s/, '')) + '</li>'); out.push('<ol>' + o.join('') + '</ol>'); continue; }
      if (!l.trim()) { flush(); i++; continue; }
      para.push(l); i++;
    }
    flush();
    return out.join('');
  }

  var wiki = null;
  function loadWiki() {
    if (wiki) return Promise.resolve(wiki);
    return fetch(url('help/help-wiki.json')).then(function (r) { return r.json(); })
      .catch(function () { return { articles: [], tours: [], tickets: [] }; })
      .then(function (j) { wiki = j; return j; });
  }
  function article(id) { return wiki && wiki.articles.filter(function (a) { return a.id === id; })[0]; }
  function searchArticles(q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return wiki.articles.map(function (a) {
      var score = 0, t = a.title.toLowerCase(), k = (a.keywords || []).join(' ').toLowerCase(), s = (a.summary + ' ' + (a.body || '')).toLowerCase();
      words.forEach(function (w) { if (t.indexOf(w) >= 0) score += 5; if (k.indexOf(w) >= 0) score += 3; if (s.indexOf(w) >= 0) score += 1; });
      if (t.indexOf(q.toLowerCase()) >= 0) score += 6;
      return { a: a, score: score };
    }).filter(function (x) { return x.score > 0; }).sort(function (x, y) { return y.score - x.score; }).map(function (x) { return x.a; });
  }
  function searchTickets(q) {
    q = q.toLowerCase().trim();
    return (wiki.tickets || []).filter(function (t) { return !q || (t.id + ' ' + t.title + ' ' + t.engineer + ' ' + t.status).toLowerCase().indexOf(q.replace(/^#/, '')) >= 0; });
  }
  var TONE = { info: 'badge-info', warning: 'badge-warning', success: 'badge-success', danger: 'badge-danger', neutral: '' };

  /* ---------------------------------------------------------------- shell */
  var rootEl, panels = {}, launchers = {}, openName = null, lastFocus = null;
  function build() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">';
    Object.keys(ICONS).forEach(function (k) { s += '<symbol id="ia-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>'; });
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
    rootEl = el('<div class="ia-root"><div class="ia-sr" role="status" aria-live="polite"></div>' +
      '<div class="ia-launch ia-launch-left"><button type="button" class="ia-fab is-round ia-fab-a11y" aria-expanded="false" aria-controls="ia-a11y" aria-label="Accessibility options (Alt + A)" title="Accessibility (Alt + A)">' + ic('accessibility') + '</button></div>' +
      '<div class="ia-launch ia-launch-right">' +
        '<button type="button" class="ia-fab is-round ia-fab-help" aria-expanded="false" aria-controls="ia-help" aria-label="Help search (/)" title="Help (/)">' + ic('circle-help') + '</button>' +
        '<button type="button" class="ia-fab is-primary ia-fab-chat" aria-expanded="false" aria-controls="ia-chat">' + ic('sparkles') + '<span class="ia-fab-label">Ask AI</span><span class="ia-sr"> (Alt + C)</span></button>' +
      '</div></div>');
    document.body.appendChild(rootEl);
    document.body.classList.add('has-assist');
    if ($('.tabbar')) document.body.classList.add('has-tabbar');
    live = $('.ia-sr', rootEl);
    launchers.a11y = $('.ia-fab-a11y', rootEl); launchers.help = $('.ia-fab-help', rootEl); launchers.chat = $('.ia-fab-chat', rootEl);
    Object.keys(launchers).forEach(function (n) { launchers[n].addEventListener('click', function () { toggle(n); }); });
  }
  function makePanel(name, side, title, sub) {
    var id = 'ia-' + name;
    var p = el('<section class="ia-panel ia-panel-' + side + '" id="' + id + '" role="dialog" aria-modal="false" aria-labelledby="' + id + '-t" hidden>' +
      '<div class="ia-head"><div style="flex:1;min-width:0"><h2 id="' + id + '-t">' + esc(title) + '</h2>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div>' +
      '<span class="ia-head-actions" style="display:flex;gap:2px"></span>' +
      '<button type="button" class="ia-icon-btn ia-close" aria-label="Close ' + esc(title) + '">' + ic('x') + '</button></div></section>');
    $('.ia-close', p).onclick = function () { close(); };
    rootEl.appendChild(p); panels[name] = p; return p;
  }
  function open(name) {
    if (openName === name) return;
    close(true);
    var p = panels[name] || create(name);
    lastFocus = document.activeElement;
    p.hidden = false; openName = name;
    p.setAttribute('aria-modal', String(isMobile()));
    launchers[name].setAttribute('aria-expanded', 'true');
    var f = $('[data-autofocus]', p) || $('input, textarea, button:not(.ia-close)', p);
    setTimeout(function () { if (f) f.focus(); }, 30);
    if (p.onopen) p.onopen();
  }
  function close(silent) {
    if (!openName) return;
    var p = panels[openName]; p.hidden = true;
    launchers[openName].setAttribute('aria-expanded', 'false');
    if (p.onclose) p.onclose();
    var n = openName; openName = null;
    if (!silent) (lastFocus && lastFocus !== document.body && document.contains(lastFocus) ? lastFocus : launchers[n]).focus();
  }
  function toggle(name) { if (openName === name) close(); else open(name); }
  function create(name) { return name === 'a11y' ? createA11y() : name === 'help' ? createHelp() : createChatPanel(); }
  /* Mobile sheets are modal: keep Tab inside */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !openName || !isMobile()) return;
    var f = $$('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])', panels[openName]).filter(visible);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* ---------------------------------------------------------------- accessibility toolbar */
  var PROFILES = [
    { id: 'low-vision', label: 'Low vision', icon: 'eye', set: { text: 140, focus: true, links: true, cursor: true, targets: true } },
    { id: 'dyslexia', label: 'Dyslexia', icon: 'type', set: { font: 'dyslexia', spacing: true, line: '1.8', contrast: 'soft', align: true, guide: 'ruler' } },
    { id: 'color', label: 'Color blind', icon: 'palette', set: { color: 'safe', links: true } },
    { id: 'motor', label: 'Motor / keyboard', icon: 'keyboard', set: { targets: true, focus: true, cursor: true } },
    { id: 'seizure', label: 'Seizure safe', icon: 'pause-circle', set: { motion: true, color: 'low' } },
    { id: 'focus', label: 'ADHD / focus', icon: 'focus', set: { guide: 'mask', motion: true } }
  ];
  var TOGGLES = {
    see: [['links', 'Highlight links', 'link-2'], ['headings', 'Highlight headings', 'type'], ['images', 'Hide images', 'image-off'], ['cursor', 'Big cursor', 'mouse-pointer-2']],
    nav: [['targets', 'Bigger buttons', 'hand'], ['focus', 'Strong focus', 'focus'], ['motion', 'Stop motion', 'pause-circle'], ['captions', 'Always captions', 'captions']]
  };
  function a11yState() { return A ? A.read() : {}; }
  function setA11y(patch) { if (!A) return; var s = a11yState(); Object.keys(patch).forEach(function (k) { s[k] = patch[k]; }); A.save(s); syncA11y(); applyRuntime(s); }

  function a11yMarkup(id) {
    var h = '';
    h += '<div class="ia-section"><h3>Profiles</h3><div class="ia-profiles">' + PROFILES.map(function (p) {
      return '<button type="button" class="ia-tile ia-profile" data-profile="' + p.id + '" aria-pressed="false"' + (p.id === 'low-vision' ? ' data-autofocus' : '') + '>' + ic(p.icon) + '<span>' + p.label + '</span></button>';
    }).join('') + '</div></div>';
    h += '<div class="ia-section"><h3>Text</h3>' +
      '<div class="ia-stepper"><span id="' + id + '-ts">Text size</span><button type="button" class="ia-icon-btn" data-step="-10" aria-label="Smaller text">' + ic('a-arrow-down') + '</button><output aria-live="polite" aria-labelledby="' + id + '-ts" data-out="text">100%</output><button type="button" class="ia-icon-btn" data-step="10" aria-label="Bigger text">' + ic('a-arrow-up') + '</button></div>' +
      seg('line', 'Line height', [['', 'Default'], ['1.5', '1.5'], ['1.8', '1.8'], ['2', '2']]) +
      seg('font', 'Font', [['', 'Default'], ['hyperlegible', 'Easy to read'], ['dyslexia', 'Dyslexia-friendly']]) +
      '<div class="ia-tiles">' + tile('spacing', 'Text spacing', 'whole-word') + tile('align', 'Align left', 'align-left') + '<button type="button" class="ia-tile" data-act="structure" aria-expanded="false">' + ic('list') + '<span>Page structure</span></button></div>' +
      '<ul class="ia-structure" hidden aria-label="Headings and regions on this page" style="margin-top:8px"></ul></div>';
    h += '<div class="ia-section"><h3>See</h3>' +
      seg('contrast', 'Contrast', [['', 'Default'], ['high', 'High'], ['soft', 'Soft'], ['invert', 'Invert']]) +
      seg('color', 'Color', [['', 'Default'], ['safe', 'Color-blind safe'], ['grayscale', 'Grayscale'], ['low', 'Less color'], ['high', 'More color']]) +
      '<div class="ia-tiles">' + TOGGLES.see.map(function (t) { return tile(t[0], t[1], t[2]); }).join('') + '</div></div>';
    var tts = 'speechSynthesis' in window;
    h += '<div class="ia-section"><h3>Read</h3>' +
      '<span class="ia-label">Read aloud' + (tts ? '' : ' (not supported in this browser)') + '</span>' +
      '<div class="ia-reader"><button type="button" class="ia-btn is-primary" data-act="read-page"' + (tts ? '' : ' disabled') + '>' + ic('play') + 'Read page</button>' +
      '<button type="button" class="ia-btn" data-act="click-read" aria-pressed="false"' + (tts ? '' : ' disabled') + '>' + ic('text-cursor-input') + 'Click to read</button>' +
      '<button type="button" class="ia-btn" data-act="stop-read" aria-label="Stop reading"' + (tts ? '' : ' disabled') + '>' + ic('square') + '</button></div>' +
      '<label class="ia-label" for="' + id + '-rate" style="margin-top:10px">Speed <span data-out="rate">1×</span></label><div class="ia-reader"><input type="range" id="' + id + '-rate" min="0.6" max="1.6" step="0.1" data-in="rate"></div>' +
      seg('guide', 'Reading guide', [['', 'Off'], ['ruler', 'Ruler'], ['mask', 'Mask']]) + '</div>';
    h += '<div class="ia-section"><h3>Navigate</h3><div class="ia-tiles">' + TOGGLES.nav.map(function (t) { return tile(t[0], t[1], t[2]); }).join('') + '</div>' +
      '<details style="margin-top:10px"><summary class="ia-label" style="cursor:pointer">Keyboard shortcuts</summary><dl class="ia-kbd-list" style="margin-top:8px">' +
      '<dt><kbd class="ia-k">Tab</kbd></dt><dd>Next control (Shift + Tab: back)</dd><dt><kbd class="ia-k">Enter</kbd></dt><dd>Select</dd><dt><kbd class="ia-k">Esc</kbd></dt><dd>Close panel or menu</dd>' +
      '<dt><kbd class="ia-k">Alt</kbd> + <kbd class="ia-k">A</kbd></dt><dd>Accessibility</dd><dt><kbd class="ia-k">/</kbd></dt><dd>Help search</dd><dt><kbd class="ia-k">Alt</kbd> + <kbd class="ia-k">C</kbd></dt><dd>Ask AI</dd></dl></details></div>';
    return h;
    function seg(key, label, opts) {
      return '<span class="ia-label" id="' + id + '-' + key + '">' + label + '</span><div class="ia-seg" role="group" aria-labelledby="' + id + '-' + key + '">' +
        opts.map(function (o) { return '<button type="button" data-set="' + key + '" data-val="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join('') + '</div>';
    }
    function tile(key, label, icon) { return '<button type="button" class="ia-tile" data-toggle="' + key + '" aria-pressed="false">' + ic(icon) + '<span>' + label + '</span></button>'; }
  }
  var a11yViews = [];
  function wireA11y(box) {
    a11yViews.push(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !box.contains(b)) return;
      var s = a11yState();
      if (b.dataset.step) { setA11y({ text: Math.max(80, Math.min(200, (+s.text || 100) + +b.dataset.step)) }); announce('Text size ' + a11yState().text + '%'); }
      else if (b.dataset.set) setA11y(kv(b.dataset.set, b.dataset.val));
      else if (b.dataset.toggle) setA11y(kv(b.dataset.toggle, !s[b.dataset.toggle]));
      else if (b.dataset.profile) {
        var p = PROFILES.filter(function (x) { return x.id === b.dataset.profile; })[0];
        if (profileOn(p, s)) { var off = {}; Object.keys(p.set).forEach(function (k) { off[k] = A.defaults[k]; }); setA11y(off); announce(p.label + ' profile off'); }
        else { setA11y(p.set); announce(p.label + ' profile on'); }
      }
      else if (b.dataset.act === 'read-page') readPage();
      else if (b.dataset.act === 'stop-read') stopReading();
      else if (b.dataset.act === 'click-read') setClickRead(!root.classList.contains('ia-click-read'));
      else if (b.dataset.act === 'structure') { var ul = $('.ia-structure', box); ul.hidden = !ul.hidden; b.setAttribute('aria-expanded', String(!ul.hidden)); if (!ul.hidden) fillStructure(ul); }
      else if (b.dataset.act === 'reset') { A.save(Object.assign({}, A.defaults)); stopReading(); setClickRead(false); syncA11y(); applyRuntime(a11yState()); announce('Accessibility settings reset'); }
    });
    var rate = $('[data-in="rate"]', box);
    rate.addEventListener('input', function () { setA11y({ rate: +rate.value }); });
    syncA11y();
    function kv(k, v) { var o = {}; o[k] = v; return o; }
  }
  function profileOn(p, s) { return Object.keys(p.set).every(function (k) { return s[k] === p.set[k]; }); }
  function syncA11y() {
    var s = a11yState();
    a11yViews.forEach(function (box) {
      $$('[data-set]', box).forEach(function (b) { b.setAttribute('aria-pressed', String((s[b.dataset.set] || '') === b.dataset.val)); });
      $$('[data-toggle]', box).forEach(function (b) { b.setAttribute('aria-pressed', String(!!s[b.dataset.toggle])); });
      $$('[data-profile]', box).forEach(function (b) { b.setAttribute('aria-pressed', String(profileOn(PROFILES.filter(function (x) { return x.id === b.dataset.profile; })[0], s))); });
      var o = $('[data-out="text"]', box); if (o) o.textContent = (s.text || 100) + '%';
      var r = $('[data-in="rate"]', box); if (r) r.value = s.rate || 1;
      var ro = $('[data-out="rate"]', box); if (ro) ro.textContent = (s.rate || 1) + '×';
      var cr = $('[data-act="click-read"]', box); if (cr) cr.setAttribute('aria-pressed', String(root.classList.contains('ia-click-read')));
    });
  }
  function createA11y() {
    var p = makePanel('a11y', 'left', 'Accessibility', 'Saved on this device');
    p.classList.add('is-wide');
    $('.ia-head-actions', p).innerHTML = '<button type="button" class="ia-icon-btn" data-act="reset" aria-label="Reset all accessibility settings" title="Reset">' + ic('rotate-ccw') + '</button>';
    var body = el('<div class="ia-body">' + a11yMarkup('ia-a11y') + '</div>');
    p.appendChild(body);
    p.appendChild(el('<div class="ia-foot"><a href="' + url('accessibility.html') + '">Accessibility statement</a><button type="button" class="ia-link" data-act="report-a11y">Report an accessibility problem</button></div>'));
    wireA11y(p);
    $('[data-act="report-a11y"]', p).onclick = function () { close(true); if (CT.reportIssue) CT.reportIssue('Accessibility'); };
    return p;
  }
  function fillStructure(ul) {
    var items = $$('h1, h2, h3, h4, main, nav, header, footer, aside, [role="search"]').filter(function (n) { return !n.closest('.ia-root') && visible(n); });
    ul.innerHTML = items.map(function (n, i) {
      var tag = n.tagName.toLowerCase(), isH = /^h\d$/.test(tag);
      var name = isH ? n.textContent.trim() : (n.getAttribute('aria-label') || ({ main: 'Main content', nav: 'Navigation', header: 'Header', footer: 'Footer', aside: 'Side panel' }[tag] || 'Search'));
      return '<li><button type="button" data-i="' + i + '" style="padding-left:' + (isH ? (+tag[1] - 1) * 12 + 8 : 8) + 'px"><span class="lvl">' + (isH ? tag.toUpperCase() : '▣') + '</span>' + esc(name.slice(0, 70)) + '</button></li>';
    }).join('') || '<li class="ia-empty">No headings found</li>';
    ul.onclick = function (e) {
      var b = e.target.closest('button[data-i]'); if (!b) return;
      var n = items[+b.dataset.i]; if (!n.hasAttribute('tabindex')) n.setAttribute('tabindex', '-1');
      if (isMobile()) close(true);
      n.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); n.focus({ preventScroll: true });
    };
  }

  /* Runtime effects: reading guide, captions, motion (pause media and GIFs) */
  var guideEls = [], guideY = 200;
  function applyRuntime(s) {
    guideEls.forEach(function (g) { g.remove(); }); guideEls = [];
    if (s.guide === 'ruler') guideEls = [rootEl.appendChild(el('<div class="ia-guide" aria-hidden="true"></div>'))];
    if (s.guide === 'mask') guideEls = [rootEl.appendChild(el('<div class="ia-mask" aria-hidden="true" style="top:0"></div>')), rootEl.appendChild(el('<div class="ia-mask" aria-hidden="true" style="bottom:0"></div>'))];
    placeGuide();
    $$('video').forEach(function (v) {
      for (var i = 0; i < v.textTracks.length; i++) if (s.captions) v.textTracks[i].mode = 'showing';
      if (s.motion && v.autoplay) v.pause();
    });
    $$('img[data-still]').forEach(function (img) { setGif(img, !s.motion); });
  }
  function placeGuide() {
    if (!guideEls.length) return;
    if (guideEls.length === 1) guideEls[0].style.top = guideY + 'px';
    else { guideEls[0].style.height = Math.max(0, guideY - 36) + 'px'; guideEls[1].style.height = Math.max(0, innerHeight - guideY - 36) + 'px'; }
  }
  document.addEventListener('pointermove', function (e) { if (guideEls.length) { guideY = e.clientY; placeGuide(); } }, { passive: true });
  document.addEventListener('focusin', function (e) { if (guideEls.length && !e.target.closest('.ia-root')) { var r = e.target.getBoundingClientRect(); guideY = r.top + r.height / 2; placeGuide(); } });
  function setGif(img, play) { if (!img.dataset.anim) img.dataset.anim = img.getAttribute('src'); img.src = play ? img.dataset.anim : img.dataset.still; var b = img.parentNode.querySelector('.ia-gif-toggle'); if (b) { b.textContent = play ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', String(!play)); } }

  /* Read aloud with sentence and word highlight */
  var reading = { queue: [], el: null };
  var hasHL = !!(window.CSS && CSS.highlights && window.Highlight);
  function readable() { var m = $('main') || document.body; return $$('h1, h2, h3, h4, p, li, blockquote, td, .lead, figcaption', m).filter(function (n) { return visible(n) && !n.closest('.ia-root, nav, .kit-bar, .kit-footer') && n.textContent.trim().length > 1 && !n.querySelector('p, li'); }); }
  function readPage() { stopReading(); reading.queue = readable(); announce('Reading the page. Press Escape to stop.'); next(); }
  function next() { var n = reading.queue.shift(); if (n) speak(n, next); else stopReading(); }
  function speak(node, done) {
    if (!('speechSynthesis' in window)) return;
    clearReading(); reading.el = node; node.classList.add('ia-reading');
    if (!visibleInView(node)) node.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
    var map = textMap(node), u = new SpeechSynthesisUtterance(map.text);
    u.rate = a11yState().rate || 1; u.lang = document.documentElement.lang || 'en-US';
    u.onboundary = function (ev) {
      if (ev.name && ev.name !== 'word') return;
      var len = ev.charLength || (map.text.slice(ev.charIndex).match(/^\S+/) || [''])[0].length;
      wordHighlight(map, ev.charIndex, ev.charIndex + len);
    };
    u.onend = u.onerror = function () { if (reading.el === node) { clearReading(); if (done) done(); } };
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  function visibleInView(n) { var r = n.getBoundingClientRect(); return r.top >= 60 && r.bottom <= innerHeight - 60; }
  function textMap(node) {
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), parts = [], text = '', t;
    while ((t = w.nextNode())) { parts.push({ n: t, start: text.length }); text += t.nodeValue; }
    return { text: text, parts: parts };
  }
  function wordHighlight(map, a, b) {
    if (!hasHL) return;
    function at(i) { for (var j = map.parts.length - 1; j >= 0; j--) if (map.parts[j].start <= i) return { n: map.parts[j].n, o: Math.min(i - map.parts[j].start, map.parts[j].n.nodeValue.length) }; return null; }
    var s = at(a), e = at(b); if (!s || !e) return;
    try { var r = new Range(); r.setStart(s.n, s.o); r.setEnd(e.n, e.o); CSS.highlights.set('ia-word', new Highlight(r)); } catch (x) {}
  }
  function clearReading() { if (reading.el) reading.el.classList.remove('ia-reading'); reading.el = null; if (hasHL) CSS.highlights.delete('ia-word'); }
  function stopReading() { reading.queue = []; if ('speechSynthesis' in window) speechSynthesis.cancel(); clearReading(); }
  function setClickRead(on) { root.classList.toggle('ia-click-read', on); syncA11y(); announce(on ? 'Click to read is on. Select any text block to hear it.' : 'Click to read is off'); if (!on) stopReading(); }
  document.addEventListener('click', function (e) {
    if (!root.classList.contains('ia-click-read') || e.target.closest('.ia-root')) return;
    var n = e.target.closest('main h1, main h2, main h3, main h4, main p, main li, main td, main blockquote, main .lead');
    if (!n) return; e.preventDefault(); e.stopPropagation(); reading.queue = []; speak(n);
  }, true);

  /* ---------------------------------------------------------------- spotlight, highlight and tours */
  var spot = null;
  function endSpot() { if (!spot) return; spot.els.forEach(function (n) { n.remove(); }); removeEventListener('resize', spot.place); removeEventListener('scroll', spot.place, true); var r = spot.ret; spot = null; if (r && document.contains(r)) r.focus(); }
  function spotlight(target, tipHtml, opts) {
    opts = opts || {};
    var ret = spot ? spot.ret : document.activeElement; endSpot();
    var catchEl = el('<div class="ia-spot-catch" aria-hidden="true"></div>'), ring = el('<div class="ia-spot' + (reduced() ? '' : ' is-pulse') + '" aria-hidden="true"></div>');
    var tip = el('<div class="ia-tip" role="dialog" aria-modal="true" tabindex="-1">' + tipHtml + '<button type="button" class="ia-icon-btn ia-tip-close" aria-label="Close">' + ic('x') + '</button></div>');
    tip.setAttribute('aria-labelledby', 'ia-tip-t');
    [catchEl, ring, tip].forEach(function (n) { rootEl.appendChild(n); });
    catchEl.onclick = function () { endSpot(); if (opts.onClose) opts.onClose(); };
    $('.ia-tip-close', tip).onclick = catchEl.onclick;
    function place() {
      var r = target && visible(target) ? target.getBoundingClientRect() : null, pad = 6;
      if (r) { ring.hidden = false; ring.style.cssText = 'top:' + (r.top - pad) + 'px;left:' + (r.left - pad) + 'px;width:' + (r.width + pad * 2) + 'px;height:' + (r.height + pad * 2) + 'px'; }
      else { ring.hidden = true; catchEl.style.background = 'rgb(0 0 0 / .55)'; }
      var tw = tip.offsetWidth, th = tip.offsetHeight, top, left;
      if (!r) { top = (innerHeight - th) / 2; left = (innerWidth - tw) / 2; }
      else if (r.bottom + th + 20 < innerHeight) { top = r.bottom + 14; left = r.left; }
      else if (r.top - th - 20 > 0) { top = r.top - th - 14; left = r.left; }
      else if (r.right + tw + 20 < innerWidth) { top = Math.max(12, r.top); left = r.right + 14; }
      else { top = Math.max(12, r.top - th - 14); left = r.left - tw - 14; }
      tip.style.top = Math.max(12, Math.min(top, innerHeight - th - 12)) + 'px';
      tip.style.left = Math.max(12, Math.min(left, innerWidth - tw - 12)) + 'px';
    }
    spot = { els: [catchEl, ring, tip], place: place, ret: ret, tip: tip };
    if (target && visible(target)) {
      var r0 = target.getBoundingClientRect();
      if (r0.top < 70 || r0.bottom > innerHeight - 40) target.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
    }
    place(); setTimeout(place, reduced() ? 0 : 380);
    addEventListener('resize', place); addEventListener('scroll', place, true);
    setTimeout(function () { var f = $('.ia-btn.is-primary', tip) || tip; f.focus(); }, 40);
    return tip;
  }
  function findTarget(sel) { if (!sel) return null; var all = $$(sel); return all.filter(visible)[0] || all[0] || null; }
  function goTo(page, param) { location.href = url(page) + (page.indexOf('?') >= 0 ? '&' : '?') + param; }

  function showArticle(id) {
    return loadWiki().then(function () {
      var a = article(id); if (!a) return;
      if (a.page && !onPage(a.page)) { goTo(a.page, 'help=' + encodeURIComponent(id)); return; }
      close(true);
      var t = findTarget(a.target);
      var note = t && !visible(t) ? '<p><em>On a small screen this is inside the menu. Open the menu to see it.</em></p>' : (a.target && !t ? '<p><em>This part is not on this page.</em></p>' : '');
      var tip = spotlight(t, '<h3 id="ia-tip-t">' + esc(a.title) + '</h3><p>' + esc(a.summary) + '</p>' + note +
        '<div class="ia-tip-foot"><button type="button" class="ia-btn" data-more>' + ic('book-open') + 'Read more</button><span class="ia-progress"></span><button type="button" class="ia-btn is-primary" data-done>Got it</button></div>');
      $('[data-done]', tip).onclick = endSpot;
      $('[data-more]', tip).onclick = function () { endSpot(); open('help'); helpApi.article(id); };
      announce('Highlighted: ' + a.title);
    });
  }
  function startTour(id, from) {
    return loadWiki().then(function () {
      var tour = (wiki.tours || []).filter(function (x) { return x.id === id; })[0]; if (!tour) return;
      if (tour.page && !onPage(tour.page)) { goTo(tour.page, 'tour=' + encodeURIComponent(id)); return; }
      close(true);
      var steps = tour.steps.filter(function (s) { return findTarget(s.target); });
      var i = Math.max(0, from || 0);
      function show() {
        var s = steps[i], t = findTarget(s.target), last = i === steps.length - 1;
        var tip = spotlight(t, '<h3 id="ia-tip-t">' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
          (t && !visible(t) ? '<p><em>On a small screen, open the menu to see this.</em></p>' : '') +
          '<div class="ia-tip-foot"><span class="ia-progress">' + (i + 1) + ' of ' + steps.length + '<span class="ia-dots" aria-hidden="true">' + steps.map(function (_, j) { return '<i class="' + (j === i ? 'on' : '') + '"></i>'; }).join('') + '</span></span>' +
          (i ? '<button type="button" class="ia-btn" data-prev>Back</button>' : '') +
          '<button type="button" class="ia-btn is-primary" data-next>' + (last ? 'Done' : 'Next') + '</button></div>', { onClose: function () { announce('Tour closed'); } });
        tip.setAttribute('aria-label', tour.title + ', step ' + (i + 1) + ' of ' + steps.length);
        $('[data-next]', tip).onclick = function () { if (last) { endSpot(); toast('Tour finished. Find it again in Help.'); } else { i++; show(); } };
        var pv = $('[data-prev]', tip); if (pv) pv.onclick = function () { i--; show(); };
        tip.onkeydown = function (e) { if (e.key === 'ArrowRight' && !last) { i++; show(); } if (e.key === 'ArrowLeft' && i) { i--; show(); } };
      }
      if (steps.length) show();
    });
  }

  /* ---------------------------------------------------------------- help search */
  var helpApi = {};
  function createHelp() {
    var p = makePanel('help', 'right', 'Help', 'Search, then select Show me to see it on the page');
    p.classList.add('is-wide');
    p.insertAdjacentHTML('beforeend',
      '<div class="ia-search" role="search">' + ic('search') + '<label class="ia-sr" for="ia-help-q">Search help</label><input id="ia-help-q" type="search" autocomplete="off" placeholder="What do you want to do?" data-autofocus aria-describedby="ia-help-count"></div>' +
      '<div class="ia-tabs" role="tablist" aria-label="Search in">' +
        '<button type="button" role="tab" id="ia-tab-art" aria-selected="true" aria-controls="ia-help-body" data-tab="art">' + ic('book-open') + 'Help <span class="ia-count" data-c="art"></span></button>' +
        '<button type="button" role="tab" id="ia-tab-page" aria-selected="false" aria-controls="ia-help-body" data-tab="page" tabindex="-1">' + ic('scan-text') + 'On this page <span class="ia-count" data-c="page"></span></button>' +
        '<button type="button" role="tab" id="ia-tab-tix" aria-selected="false" aria-controls="ia-help-body" data-tab="tix" tabindex="-1">' + ic('ticket') + 'Tickets <span class="ia-count" data-c="tix"></span></button>' +
      '</div><div class="ia-body" id="ia-help-body" role="tabpanel" aria-labelledby="ia-tab-art"></div><span class="ia-sr" id="ia-help-count"></span>' +
      '<div class="ia-foot"><a href="' + url('walkthrough.html') + '">' + 'Walkthrough and tutorials</a><a href="' + url('help.html') + '">How Help works</a></div>');
    var q = $('#ia-help-q', p), body = $('.ia-body', p), tab = 'art', finds = [], cur = -1, timer;
    var tabs = $$('[role="tab"]', p);
    tabs.forEach(function (b) { b.onclick = function () { setTab(b.dataset.tab); }; });
    $('.ia-tabs', p).addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement); if (i < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; setTab(n.dataset.tab); n.focus(); }
    });
    function setTab(t) {
      tab = t; tabs.forEach(function (b) { var on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      body.setAttribute('aria-labelledby', 'ia-tab-' + t); render();
    }
    q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(render, 120); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && tab === 'page' && finds.length) { e.preventDefault(); goFind(e.shiftKey ? cur - 1 : cur + 1); }
      else if (e.key === 'Enter') { var f = $('.ia-result', body); if (f) { e.preventDefault(); f.click(); } }
      else if (e.key === 'ArrowDown') { var r = $('.ia-result', body); if (r) { e.preventDefault(); r.focus(); } }
    });
    body.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var rs = $$('.ia-result', body), i = rs.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); (rs[i + (e.key === 'ArrowDown' ? 1 : -1)] || (e.key === 'ArrowUp' ? q : rs[i])).focus();
    });
    function counts(v) {
      $('[data-c="art"]', p).textContent = v ? searchArticles(v).length : '';
      $('[data-c="tix"]', p).textContent = v ? searchTickets(v).length : '';
      $('[data-c="page"]', p).textContent = v && v.length > 1 ? countPage(v) : '';
    }
    function render() {
      var v = q.value.trim();
      loadWiki().then(function () {
        counts(v);
        if (tab !== 'page') clearFinds();
        if (tab === 'art') renderArticles(v); else if (tab === 'page') renderPage(v); else renderTickets(v);
      });
    }
    function renderArticles(v) {
      if (!v) {
        body.innerHTML = '<h3 class="ia-label">Popular</h3><div class="ia-chips">' + ['new-ticket', 'find-ticket', 'dark-mode', 'accessibility-tools', 'read-aloud', 'report-issue'].map(function (id) { var a = article(id); return a ? '<button type="button" class="ia-chip" data-article="' + id + '">' + ic(a.icon || 'circle-help') + esc(a.title) + '</button>' : ''; }).join('') + '</div>' +
          '<h3 class="ia-label">Walkthroughs</h3><ul class="ia-results">' + (wiki.tours || []).map(function (t) { return '<li><button type="button" class="ia-result" data-tour="' + t.id + '">' + ic('compass') + '<div><strong>' + esc(t.title) + '</strong><span>' + t.steps.length + ' steps' + (t.page && !onPage(t.page) ? ' · opens ' + esc(t.page) : ' · on this page') + '</span></div></button></li>'; }).join('') + '</ul>';
        say('');
        return;
      }
      var res = searchArticles(v);
      say(res.length + ' help articles');
      body.innerHTML = res.length ? '<ul class="ia-results">' + res.slice(0, 12).map(function (a) {
        return '<li><button type="button" class="ia-result" data-article="' + a.id + '">' + ic(a.icon || 'circle-help') + '<div><strong>' + markText(a.title, v) + '</strong><span>' + markText(a.summary, v) + '</span>' +
          '<span class="ia-where">' + (a.page && !onPage(a.page) ? 'On ' + esc(a.page.split('?')[0]) : a.target ? 'On this page' : 'Guide') + '</span></div></button></li>';
      }).join('') + '</ul>' : '<div class="ia-empty">No help articles for “' + esc(v) + '”.<br><button type="button" class="ia-chip" style="margin-top:10px" data-ask="' + esc(v) + '">' + ic('sparkles') + 'Ask AI instead</button></div>';
    }
    function renderTickets(v) {
      var res = searchTickets(v);
      say(res.length + ' tickets');
      body.innerHTML = res.length ? '<ul class="ia-results">' + res.map(function (t) {
        return '<li><button type="button" class="ia-result ia-ticket-row" data-ticket="' + t.id + '"><b>#' + esc(t.id) + '</b><strong>' + markText(t.title, v) + '</strong><span class="badge ' + (TONE[t.tone] || '') + '">' + esc(t.status) + '</span><span class="ia-sub">' + esc(t.engineer) + ' · ' + esc(t.updated) + ' · ' + esc(t.priority) + ' priority</span></button></li>';
      }).join('') + '</ul>' : '<div class="ia-empty">No tickets match “' + esc(v) + '”.</div>';
    }
    function renderPage(v) {
      clearFinds();
      if (v.length < 2) { body.innerHTML = '<div class="ia-empty">Type at least 2 letters to find them on this page.<br>Enter: next match · Shift + Enter: previous</div>'; say(''); return; }
      finds = findOnPage(v);
      say(finds.length + ' matches on this page');
      body.innerHTML = finds.length ? '<p class="ia-label" style="display:flex;justify-content:space-between;align-items:center">' + finds.length + ' matches <span><button type="button" class="ia-icon-btn" data-find="-1" aria-label="Previous match">' + ic('arrow-left') + '</button><button type="button" class="ia-icon-btn" data-find="1" aria-label="Next match">' + ic('arrow-right') + '</button></span></p><ul class="ia-results">' +
        finds.slice(0, 40).map(function (m, i) { return '<li><button type="button" class="ia-result" data-goto="' + i + '">' + ic('map-pin') + '<div><span>' + m.snippet + '</span></div></button></li>'; }).join('') + '</ul>' : '<div class="ia-empty">“' + esc(v) + '” is not on this page. Try the Help tab.</div>';
    }
    function say(t) { $('#ia-help-count', p).textContent = t; }
    function goFind(i) {
      if (!finds.length) return; cur = (i + finds.length) % finds.length;
      finds.forEach(function (m, j) { m.marks.forEach(function (mk) { mk.classList.toggle('is-current', j === cur); }); });
      var mk = finds[cur].marks[0];
      if (isMobile()) close(true);
      mk.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
      announce('Match ' + (cur + 1) + ' of ' + finds.length);
    }
    function clearFinds() {
      $$('mark.ia-find').forEach(function (m) { var t = document.createTextNode(m.textContent); m.parentNode.replaceChild(t, m); t.parentNode.normalize(); });
      finds = []; cur = -1;
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.article) showDetail(b.dataset.article);
      else if (b.dataset.tour) { startTour(b.dataset.tour); }
      else if (b.dataset.ticket) { close(true); openChat('Ticket lookup', b.dataset.ticket); }
      else if (b.dataset.ask) { close(true); openChat('AI Assistant', b.dataset.ask); }
      else if (b.dataset.goto) goFind(+b.dataset.goto);
      else if (b.dataset.find) goFind(cur + +b.dataset.find);
      else if (b.dataset.back !== undefined) render();
      else if (b.dataset.show) showArticle(b.dataset.show);
      else if (b.dataset.gif) { var img = b.closest('figure').querySelector('img'); setGif(img, img.src.indexOf(img.dataset.still) >= 0 || !img.dataset.anim); }
    });
    function showDetail(id) {
      var a = article(id); if (!a) return;
      var media = (a.media || []).map(function (m) {
        if (m.type === 'video') return '<figure class="ia-media"><video controls preload="metadata" playsinline poster="' + url(m.poster || '') + '"><source src="' + url(m.src) + '" type="video/mp4">' + (m.captions ? '<track kind="captions" srclang="en" label="English" src="' + url(m.captions) + '"' + (a11yState().captions ? ' default' : '') + '>' : '') + '</video><figcaption>' + esc(m.alt) + (m.transcript ? ' <a href="' + url(m.transcript) + '" target="_blank">Transcript</a>' : '') + '</figcaption></figure>';
        if (m.type === 'gif') { var still = a11yState().motion || reduced(); return '<figure class="ia-media"><img src="' + url(still ? m.still : m.src) + '" data-anim="' + url(m.src) + '" data-still="' + url(m.still) + '" alt="' + esc(m.alt) + '"><figcaption>' + esc(m.alt) + '<button type="button" class="ia-gif-toggle" data-gif aria-pressed="' + still + '">' + (still ? 'Play' : 'Pause') + '</button></figcaption></figure>'; }
        return '<figure class="ia-media"><img src="' + url(m.src) + '" alt="' + esc(m.alt) + '" loading="lazy"></figure>';
      }).join('');
      var elsewhere = a.page && !onPage(a.page);
      body.innerHTML = '<button type="button" class="ia-back" data-back>' + ic('arrow-left') + 'Back to results</button><article class="ia-article"><h3 tabindex="-1">' + esc(a.title) + '</h3>' + md(a.body || a.summary) + media +
        '<div class="ia-actions">' + (a.target ? '<button type="button" class="ia-btn is-primary" data-show="' + a.id + '">' + ic('focus') + (elsewhere ? 'Take me there' : 'Show me') + '</button>' : '') +
        '<button type="button" class="ia-btn" data-ask="' + esc(a.title) + '">' + ic('sparkles') + 'Ask AI</button></div></article>';
      $('.ia-article h3', body).focus();
    }
    helpApi.article = function (id) { loadWiki().then(function () { showDetail(id); }); };
    helpApi.search = function (v, t) { q.value = v || ''; setTab(t || 'art'); };
    p.onopen = function () { render(); };
    p.onclose = function () { clearFinds(); };
    return p;
  }
  function pageTextNodes() {
    var scope = $('main') || document.body, out = [];
    var w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var pEl = n.parentElement; if (!pEl || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (pEl.closest('script, style, noscript, .ia-root, svg, [hidden], [aria-hidden="true"], textarea, select, option')) return NodeFilter.FILTER_REJECT;
      return visible(pEl) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    var n; while ((n = w.nextNode())) out.push(n); return out;
  }
  function countPage(v) { var re = new RegExp(escRe(v), 'gi'), c = 0; pageTextNodes().forEach(function (n) { c += (n.nodeValue.match(re) || []).length; }); return c; }
  function findOnPage(v) {
    var re = new RegExp(escRe(v), 'gi'), res = [];
    pageTextNodes().forEach(function (n) {
      var text = n.nodeValue, m, hits = []; re.lastIndex = 0;
      while ((m = re.exec(text))) hits.push(m.index);
      for (var k = hits.length - 1; k >= 0; k--) {
        var i = hits[k], after = n.splitText(i); after.splitText(v.length);
        var mk = document.createElement('mark'); mk.className = 'ia-find'; mk.textContent = after.nodeValue; after.parentNode.replaceChild(mk, after);
        var ctx = (text.slice(Math.max(0, i - 40), i) + '\u0001' + text.substr(i, v.length) + '\u0002' + text.slice(i + v.length, i + v.length + 50)).replace(/\s+/g, ' ');
        res.unshift({ marks: [mk], snippet: (i > 40 ? '…' : '') + esc(ctx).replace('\u0001', '<mark>').replace('\u0002', '</mark>') + '…' });
      }
    });
    res.sort(function (x, y) { return x.marks[0].compareDocumentPosition(y.marks[0]) & 4 ? -1 : 1; });
    return res;
  }

  /* ---------------------------------------------------------------- chat */
  var EMOJI = '😀 😂 🙂 😉 😍 🤔 😅 😢 👍 👎 🙏 👏 🎉 ✅ ❌ ⚠️ 🔥 💡 📎 📅 🖥️ 💻 🔒 🔑 📧 📞 🛠️ 🚀 ⏰ ❤️ 👋 ☕'.split(' ');
  var chats = [];
  function chatMarkup(cid) {
    var tb = function (cmd, label, icon, key) { return '<button type="button" class="ia-icon-btn" data-fmt="' + cmd + '" aria-label="' + label + (key ? ' (' + key + ')' : '') + '" title="' + label + (key ? ' (' + key + ')' : '') + '">' + ic(icon) + '</button>'; };
    return '<div class="ia-mode" role="group" aria-label="Chat mode"><button type="button" data-mode="AI Assistant" aria-pressed="true">' + ic('sparkles') + 'AI Assistant</button><button type="button" data-mode="Ticket lookup" aria-pressed="false">' + ic('ticket') + 'Ticket lookup</button></div>' +
      '<div class="ia-log" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></div>' +
      '<div class="ia-suggest"></div>' +
      '<div class="ia-composer-wrap"><div class="ia-composer">' +
        '<div class="ia-toolbar" role="toolbar" aria-label="Formatting" hidden>' +
          tb('bold', 'Bold', 'bold', 'Ctrl+B') + tb('italic', 'Italic', 'italic', 'Ctrl+I') + tb('underline', 'Underline', 'underline', 'Ctrl+U') + tb('strike', 'Strikethrough', 'strikethrough', 'Ctrl+Shift+X') + '<span class="sep"></span>' +
          tb('ul', 'Bulleted list', 'list') + tb('ol', 'Numbered list', 'list-ordered') + '<span class="sep"></span>' +
          tb('mark', 'Highlight', 'highlighter') + tb('color', 'Font color', 'baseline') + tb('size', 'Font size', 'a-large-small') + '<span class="sep"></span>' +
          tb('quote', 'Quote', 'quote') + tb('link', 'Insert link', 'link', 'Ctrl+K') + tb('code', 'Code', 'code-xml', 'Ctrl+E') + tb('more', 'More options', 'ellipsis') +
          '<span class="grow"></span>' + tb('clear', 'Delete draft', 'trash-2') +
        '</div>' +
        '<label class="ia-sr" for="' + cid + '-in">Message</label><textarea id="' + cid + '-in" rows="2" placeholder="Type a message" data-autofocus></textarea>' +
        '<div class="ia-attach" hidden></div>' +
        '<div class="ia-actionbar"><span class="ia-hint">Shift + Enter: new line</span>' +
          '<button type="button" class="ia-icon-btn" data-act="format" aria-pressed="false" aria-label="Show formatting" title="Format">' + ic('pen-line') + '</button>' +
          '<button type="button" class="ia-icon-btn" data-act="emoji" aria-label="Emoji" aria-haspopup="true" title="Emoji">' + ic('face-slightly-smiling') + '</button>' +
          '<button type="button" class="ia-icon-btn" data-act="attach" aria-label="Attach a file" title="Attach">' + ic('paperclip') + '</button>' +
          '<button type="button" class="ia-icon-btn" data-act="mention" aria-label="Mention a person or ticket" title="Mention">' + ic('at-sign') + '</button>' +
          '<button type="button" class="ia-icon-btn" data-act="plus" aria-label="More actions" aria-haspopup="true" title="More">' + ic('plus') + '</button><span class="sep"></span>' +
          '<button type="button" class="ia-icon-btn ia-send" data-act="send" aria-label="Send" title="Send (Enter)" disabled>' + ic('send-horizontal') + '</button>' +
        '</div><input type="file" hidden multiple></div></div>' +
      '<p class="ia-notice">AI can make mistakes. Check important details. Never type passwords or MFA codes. This sample uses demo replies.</p>';
  }
  function mountChat(container, opts) {
    opts = opts || {};
    var cid = 'ia-c' + (++uid);
    container.insertAdjacentHTML('beforeend', chatMarkup(cid));
    var log = $('.ia-log', container), ta = $('textarea', container), send = $('[data-act="send"]', container), toolbar = $('.ia-toolbar', container);
    var sug = $('.ia-suggest', container), attach = $('.ia-attach', container), file = $('input[type=file]', container), wrap = $('.ia-composer-wrap', container);
    var state = { mode: 'AI Assistant', files: [] }, pop = null;
    var api = { container: container };
    function time() { return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
    function add(role, html, extra) {
      var avatar = role === 'user' ? '<span class="ia-avatar" style="background:var(--surface-2);color:var(--text)">JD</span>' : role === 'bot' || role === 'error' ? '<span class="ia-avatar">' + ic('bot') + '</span>' : '';
      var who = role === 'user' ? 'You' : role === 'system' ? '' : 'CTMS Assistant';
      var meta = role === 'system' ? '' : '<div class="ia-meta">' + who + ' · ' + time() + (role === 'bot' ? '<button type="button" class="ia-icon-btn" data-copy aria-label="Copy reply">' + ic('copy') + '</button><button type="button" class="ia-icon-btn" data-rate="up" aria-pressed="false" aria-label="Helpful">' + ic('thumbs-up') + '</button><button type="button" class="ia-icon-btn" data-rate="down" aria-pressed="false" aria-label="Not helpful">' + ic('thumbs-down') + '</button>' : '') + (role === 'error' ? '<button type="button" class="ia-btn" data-retry style="min-height:28px;padding:0 10px">' + ic('rotate-ccw') + 'Retry</button>' : '') + '</div>';
      var m = el('<div class="ia-msg is-' + (role === 'bot' ? 'bot' : role) + '">' + avatar + '<div><div class="ia-bubble">' + html + (extra || '') + '</div>' + meta + '</div></div>');
      log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
    }
    function typing() { return add('bot-typing', '<span class="ia-typing" role="img" aria-label="Assistant is typing"><i></i><i></i><i></i></span>'); }
    function suggestions(list) { sug.innerHTML = list.map(function (s) { return '<button type="button" class="ia-chip" data-say="' + esc(s) + '">' + esc(s) + '</button>'; }).join(''); }
    function greet() {
      log.innerHTML = '';
      add('system', 'Chat started · ' + time());
      if (state.mode === 'AI Assistant') {
        add('bot', md('Hi Jordan 👋 I can **look up tickets**, explain how the portal works, and help with common IT problems. What do you need?'));
        suggestions(['Status of ticket 48213', 'I forgot my password', 'Make the text bigger', 'Show formatting examples', 'Talk to a person']);
      } else {
        add('bot', md('Type a **ticket number** or words from the title. Example: `48213` or `VPN`.'));
        suggestions(['48213', 'VPN', 'Waiting on you', 'laptop']);
      }
    }
    function setMode(m) {
      state.mode = m; $$('[data-mode]', container).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === m)); });
      ta.placeholder = m === 'AI Assistant' ? 'Type a message' : 'Ticket number or keywords';
      greet();
    }
    function ticketCard(t) {
      return '<div class="ia-ticket"><div class="row1"><span>#' + esc(t.id) + ' ' + esc(t.title) + '</span><span class="badge ' + (TONE[t.tone] || '') + '">' + esc(t.status) + '</span></div><small>' + esc(t.engineer) + ' · ' + esc(t.priority) + ' priority · updated ' + esc(t.updated) + '</small>' +
        '<div class="ia-chips" style="margin:6px 0 0"><a class="ia-chip" href="#" data-act-chip="open-ticket">' + ic('arrow-right') + 'Open ticket</a><button type="button" class="ia-chip" data-say="Add a note to ' + esc(t.id) + '">Add a note</button></div></div>';
    }
    function actionChips(list) { return '<div class="ia-chips" style="margin:8px 0 0">' + list.map(function (c) { return '<button type="button" class="ia-chip" data-do="' + esc(c[0]) + '">' + ic(c[2] || 'arrow-right') + esc(c[1]) + '</button>'; }).join('') + '</div>'; }
    function reply(text) {
      var t = text.toLowerCase(), num = text.match(/\b(4\d{4})\b/);
      if (state.mode === 'Ticket lookup' || num) {
        var res = num ? wiki.tickets.filter(function (x) { return x.id === num[1]; }) : searchTickets(text);
        if (!res.length) return { html: md('I couldn\'t find a ticket matching **' + text + '**. Check the number, or open **Help → Tickets** to browse.') };
        return { html: md(res.length === 1 ? 'Here is the ticket:' : 'I found **' + res.length + '** tickets:'), extra: res.slice(0, 3).map(ticketCard).join('') };
      }
      if (/person|human|agent|engineer|someone|call me/.test(t)) return { system: 'Connecting you to the CTMS service desk · usual wait under 2 minutes', html: md('I\'ve passed this chat to the service desk so you don\'t have to repeat yourself. A person will join here.\n\nUrgent? Call **844-286-7644** (24/7).') };
      if (/password|locked|mfa|sign in|login|log in/.test(t)) return { html: md('Let\'s get you back in:\n\n1. On the sign-in page, select **Forgot password**.\n2. Follow the steps on your phone to verify.\n3. Still locked out? Call **844-286-7644**.\n\n> {red}CTMS will never ask for your password or MFA code{/red} in chat, email or on the phone.') };
      if (/bigger|text size|zoom|contrast|dyslex|read aloud|accessib|color ?blind|font/.test(t)) return { html: md('Open **Accessibility** at the bottom left (or press `Alt + A`). You can:\n\n- make text **bigger** and spacing wider\n- switch to **high contrast** or a **color-blind safe** palette\n- use a **dyslexia-friendly** font and a **reading guide**\n- have the page **read aloud** with each word highlighted'), extra: actionChips([['a11y', 'Open Accessibility', 'accessibility']]) };
      if (/format|markdown|example/.test(t)) return { html: md('Formatting you can use (select **Format** ✏️ to show the toolbar):\n\n- **Bold**, *italic*, ++underline++, ~~strikethrough~~\n- ==Highlight==, {red}color{/red}, ^^bigger text^^\n- `inline code` and [links](help.html)\n\n> Quotes stand out like this.\n\n```\nCode blocks keep spacing.\n```') };
      if (/error|fail|broken test/.test(t)) return { error: true, html: md('**Something went wrong** sending that. Your message is kept. Select **Retry**.') };
      if (/tour|walkthrough|tutorial|how do i use/.test(t)) return { html: md('I can walk you through the portal step by step.'), extra: actionChips([['tour:portal', 'Start the portal tour', 'compass'], ['walk', 'Open the walkthrough page', 'book-open']]) };
      var arts = searchArticles(text).slice(0, 2);
      if (arts.length) return { html: md('This should help: **' + arts[0].title + '**\n\n' + arts[0].summary), extra: actionChips(arts.map(function (a) { return ['show:' + a.id, 'Show me: ' + a.title, 'focus']; })) };
      return { html: md('I can help with **tickets**, **accounts and passwords**, **devices**, and **how to use the portal**. Could you tell me a bit more?\n\nOr type **talk to a person**.') };
    }
    function submit(text) {
      text = (text != null ? text : ta.value).trim();
      if (!text && !state.files.length) return;
      var files = state.files.map(function (f) { return '📎 ' + esc(f); }).join('<br>');
      add('user', md(text) + (files ? '<p>' + files + '</p>' : ''));
      ta.value = ''; state.files = []; renderAttach(); autosize(); sync(); sug.innerHTML = '';
      var ty = typing();
      loadWiki().then(function () {
        setTimeout(function () {
          ty.remove(); var r = reply(text);
          if (r.system) add('system', esc(r.system));
          var m = add(r.error ? 'error' : 'bot', r.html, r.extra);
          if (r.error) $('[data-retry]', m).onclick = function () { m.remove(); var tt = typing(); setTimeout(function () { tt.remove(); add('bot', md('Sent. ✅ Thanks for waiting.')); }, 700); };
          announce('Assistant replied');
        }, reduced() ? 200 : 650 + Math.random() * 500);
      });
    }
    /* formatting */
    function wrapSel(before, after, placeholder) {
      var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value, sel = v.slice(s, e) || placeholder || '';
      ta.value = v.slice(0, s) + before + sel + after + v.slice(e);
      ta.focus(); ta.setSelectionRange(s + before.length, s + before.length + sel.length); sync();
    }
    function prefixLines(fn) {
      var v = ta.value, s = v.lastIndexOf('\n', ta.selectionStart - 1) + 1, e = v.indexOf('\n', ta.selectionEnd); if (e < 0) e = v.length;
      var lines = v.slice(s, e).split('\n').map(fn); ta.value = v.slice(0, s) + lines.join('\n') + v.slice(e); ta.focus(); sync();
    }
    function popup(html, anchor) {
      closePop(); pop = el('<div class="ia-pop">' + html + '</div>'); wrap.appendChild(pop);
      var f = $('button, input', pop); if (f) f.focus();
      pop.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closePop(); anchor.focus(); } });
      return pop;
    }
    function closePop() { if (pop) { pop.remove(); pop = null; } }
    function fmt(cmd, btn) {
      if (cmd === 'bold') wrapSel('**', '**', 'bold text');
      else if (cmd === 'italic') wrapSel('*', '*', 'italic text');
      else if (cmd === 'underline') wrapSel('++', '++', 'underlined');
      else if (cmd === 'strike') wrapSel('~~', '~~', 'struck');
      else if (cmd === 'mark') wrapSel('==', '==', 'highlighted');
      else if (cmd === 'size') wrapSel('^^', '^^', 'bigger text');
      else if (cmd === 'code') { var multi = ta.value.slice(ta.selectionStart, ta.selectionEnd).indexOf('\n') >= 0; wrapSel(multi ? '```\n' : '`', multi ? '\n```' : '`', 'code'); }
      else if (cmd === 'ul') prefixLines(function (l) { return /^- /.test(l) ? l.slice(2) : '- ' + l; });
      else if (cmd === 'ol') { var n = 0; prefixLines(function (l) { return /^\d+\. /.test(l) ? l.replace(/^\d+\. /, '') : (++n) + '. ' + l; }); }
      else if (cmd === 'quote') prefixLines(function (l) { return /^> /.test(l) ? l.slice(2) : '> ' + l; });
      else if (cmd === 'clear') { if (!ta.value || confirm('Delete this draft?')) { ta.value = ''; state.files = []; renderAttach(); sync(); ta.focus(); } }
      else if (cmd === 'color') {
        var pp = popup('<div class="ia-colors" role="group" aria-label="Font color">' + [['red', 'var(--accent)', 'Red'], ['blue', 'var(--info)', 'Blue'], ['green', 'var(--success)', 'Green'], ['amber', 'var(--warning)', 'Amber']].map(function (c) { return '<button type="button" data-c="' + c[0] + '" style="background:' + c[1] + '" aria-label="' + c[2] + '"></button>'; }).join('') + '</div>', btn);
        pp.onclick = function (e) { var b = e.target.closest('[data-c]'); if (b) { closePop(); wrapSel('{' + b.dataset.c + '}', '{/' + b.dataset.c + '}', 'colored text'); } };
      }
      else if (cmd === 'link') {
        var selText = ta.value.slice(ta.selectionStart, ta.selectionEnd), s0 = ta.selectionStart, e0 = ta.selectionEnd;
        var lp = popup('<form style="display:grid;gap:8px;width:260px"><label class="ia-label" style="margin:0">Text<input class="input" name="t" value="' + esc(selText) + '" style="margin-top:4px;width:100%"></label><label class="ia-label" style="margin:0">Address<input class="input" name="u" type="url" placeholder="https://" required style="margin-top:4px;width:100%"></label><button class="ia-btn is-primary" type="submit">Insert link</button></form>', btn);
        $('form', lp).onsubmit = function (e) { e.preventDefault(); var t = this.t.value || this.u.value; ta.setSelectionRange(s0, e0); closePop(); wrapSel('[' + t + '](' + this.u.value + ')', '', ''); };
        if (selText) $('[name=u]', lp).focus();
      }
      else if (cmd === 'more') {
        var mp = popup('<div class="ia-menu" role="menu"><button type="button" role="menuitem" data-m="h">' + ic('type') + 'Heading</button><button type="button" role="menuitem" data-m="block">' + ic('code-xml') + 'Code block</button><button type="button" role="menuitem" data-m="plain">' + ic('rotate-ccw') + 'Remove formatting</button><button type="button" role="menuitem" data-m="help">' + ic('circle-help') + 'Formatting help</button></div>', btn);
        mp.onclick = function (e) {
          var b = e.target.closest('[data-m]'); if (!b) return; closePop();
          if (b.dataset.m === 'h') prefixLines(function (l) { return '### ' + l.replace(/^#+\s/, ''); });
          if (b.dataset.m === 'block') wrapSel('```\n', '\n```', 'code');
          if (b.dataset.m === 'plain') { ta.value = ta.value.replace(/(\*\*|\+\+|~~|==|\^\^|`{1,3}|\{\/?(red|blue|green|amber)\})/g, '').replace(/^(#{1,4}|>|-|\d+\.)\s/gm, ''); sync(); }
          if (b.dataset.m === 'help') submit('Show formatting examples');
        };
      }
    }
    function renderAttach() {
      attach.hidden = !state.files.length;
      attach.innerHTML = state.files.map(function (f, i) { return '<span>📎 ' + esc(f) + '<button type="button" data-rm="' + i + '" aria-label="Remove ' + esc(f) + '">' + ic('x') + '</button></span>'; }).join('');
      sync();
    }
    function autosize() { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 180) + 'px'; }
    function sync() { send.disabled = !ta.value.trim() && !state.files.length; autosize(); }
    ta.addEventListener('input', sync);
    ta.addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); return; }
      if (!mod) return;
      var map = { b: 'bold', i: 'italic', u: 'underline', e: 'code', k: 'link' };
      if (e.shiftKey && k === 'x') { e.preventDefault(); fmt('strike'); }
      else if (!e.shiftKey && map[k]) { e.preventDefault(); e.stopPropagation(); fmt(map[k], $('[data-fmt="' + map[k] + '"]', container)); }
    });
    container.addEventListener('click', function (e) {
      var b = e.target.closest('button, a[data-act-chip]'); if (!b || !container.contains(b)) return;
      if (b.dataset.fmt) { if (toolbar.hidden) { toolbar.hidden = false; } fmt(b.dataset.fmt, b); }
      else if (b.dataset.mode) setMode(b.dataset.mode);
      else if (b.dataset.say) submit(b.dataset.say);
      else if (b.dataset.rm) { state.files.splice(+b.dataset.rm, 1); renderAttach(); }
      else if (b.dataset.copy !== undefined) { var txt = b.closest('.ia-msg').querySelector('.ia-bubble').innerText; (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Reply copied'); }, function () {}); }
      else if (b.dataset.rate) { var on = b.getAttribute('aria-pressed') !== 'true'; $$('[data-rate]', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', String(on)); if (on) toast('Thanks for the feedback'); }
      else if (b.dataset.actChip) { e.preventDefault(); toast('Opens the ticket in the portal'); }
      else if (b.dataset.do) {
        var d = b.dataset.do;
        if (d === 'a11y') { if (opts.inline) toast('Opens the Accessibility panel'); else open('a11y'); }
        else if (d === 'walk') location.href = url('walkthrough.html');
        else if (d.indexOf('tour:') === 0) startTour(d.slice(5));
        else if (d.indexOf('show:') === 0) showArticle(d.slice(5));
      }
      else if (b.dataset.act === 'send') submit();
      else if (b.dataset.act === 'format') { toolbar.hidden = !toolbar.hidden; b.setAttribute('aria-pressed', String(!toolbar.hidden)); b.setAttribute('aria-label', toolbar.hidden ? 'Show formatting' : 'Hide formatting'); if (!toolbar.hidden) $('.ia-icon-btn', toolbar).focus(); }
      else if (b.dataset.act === 'emoji') {
        var ep = popup('<div class="ia-emoji" role="group" aria-label="Emoji">' + EMOJI.map(function (x) { return '<button type="button" aria-label="' + x + '">' + x + '</button>'; }).join('') + '</div>', b);
        ep.onclick = function (ev) { var x = ev.target.closest('button'); if (x) { closePop(); wrapSel(x.textContent, '', ''); } };
      }
      else if (b.dataset.act === 'attach') file.click();
      else if (b.dataset.act === 'mention') wrapSel('@', '', '');
      else if (b.dataset.act === 'plus') {
        var pl = popup('<div class="ia-menu" role="menu"><button type="button" role="menuitem" data-p="ticket">' + ic('ticket') + 'Create a ticket from this chat</button><button type="button" role="menuitem" data-p="shot">' + ic('scan-text') + 'Share a screenshot</button><button type="button" role="menuitem" data-p="call">' + ic('rotate-ccw-clock') + 'Request a call back</button></div>', b);
        pl.onclick = function (ev) { var x = ev.target.closest('[data-p]'); if (!x) return; closePop(); toast({ ticket: 'Ticket #48231 created from this chat', shot: 'Choose a window to share', call: 'Call back requested. We will call within 15 minutes.' }[x.dataset.p]); };
      }
    });
    document.addEventListener('click', function (e) { if (pop && !pop.contains(e.target) && !e.target.closest('.ia-composer-wrap')) closePop(); });
    file.addEventListener('change', function () { Array.prototype.forEach.call(file.files, function (f) { state.files.push(f.name); }); file.value = ''; renderAttach(); });
    $$('[data-mode]', container).forEach(function () {});
    api.ask = function (mode, text) { if (mode && mode !== state.mode) setMode(mode); if (text) submit(text); };
    api.newChat = function () { greet(); };
    setMode(opts.mode || 'AI Assistant');
    chats.push(api);
    return api;
  }
  var mainChat;
  function createChatPanel() {
    var p = makePanel('chat', 'right', 'CTMS Assistant', 'AI · answers can be wrong · Ask for a person any time');
    p.classList.add('ia-chat', 'is-wide');
    $('.ia-head-actions', p).innerHTML = '<button type="button" class="ia-icon-btn" data-act="max" aria-pressed="false" aria-label="Expand chat">' + ic('maximize-2') + '</button><button type="button" class="ia-icon-btn" data-act="new" aria-label="New chat">' + ic('square-pen') + '</button>';
    mainChat = mountChat(p);
    $('[data-act="max"]', p).onclick = function () { var on = p.classList.toggle('is-max'); this.setAttribute('aria-pressed', String(on)); this.setAttribute('aria-label', on ? 'Shrink chat' : 'Expand chat'); this.innerHTML = ic(on ? 'minimize-2' : 'maximize-2'); };
    $('[data-act="new"]', p).onclick = function () { mainChat.newChat(); announce('New chat started'); };
    return p;
  }
  function openChat(mode, text) { open('chat'); setTimeout(function () { mainChat.ask(mode, text); }, 60); }

  /* ---------------------------------------------------------------- global keys and links */
  document.addEventListener('keydown', function (e) {
    var typingIn = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyA') { e.preventDefault(); toggle('a11y'); }
    else if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyC') { e.preventDefault(); toggle('chat'); }
    else if (e.key === '/' && !typingIn && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open('help'); }
    else if (e.key === 'Escape') {
      if (spot) { e.preventDefault(); endSpot(); }
      else if (reading.el || reading.queue.length) stopReading();
      else if (openName && !e.defaultPrevented && !document.querySelector('dialog[open]')) close();
    }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-assist]'); if (!b || b.closest('.ia-root')) return;
    var v = b.getAttribute('data-assist'); e.preventDefault();
    if (v === 'a11y' || v === 'help' || v === 'chat') open(v);
    else if (v.indexOf('tour:') === 0) startTour(v.slice(5));
    else if (v.indexOf('show:') === 0) showArticle(v.slice(5));
    else if (v.indexOf('ask:') === 0) openChat('AI Assistant', v.slice(4));
    else if (v.indexOf('search:') === 0) { open('help'); helpApi.search(v.slice(7)); }
  });

  function init() {
    build();
    applyRuntime(a11yState());
    var qs = new URLSearchParams(location.search);
    if (qs.get('help')) setTimeout(function () { showArticle(qs.get('help')); }, 300);
    if (qs.get('tour')) setTimeout(function () { startTour(qs.get('tour')); }, 300);
    if (qs.get('assist')) setTimeout(function () { open(qs.get('assist')); }, 100);
  }
  window.CTMSAssist = {
    open: open, close: close, startTour: startTour, showArticle: showArticle, md: md,
    mountChat: function (node, o) { return mountChat(node, Object.assign({ inline: true }, o || {})); },
    mountA11y: function (node) { node.innerHTML = a11yMarkup('ia-inl' + (++uid)); wireA11y(node); },
    wiki: loadWiki
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
