/*
 * White-label preview: picks a client brand and loads its brand.css and logos.
 * Load in <head> after ../assets/ctms.js and WITHOUT defer:
 *   <script src="assets/whitelabel.js"></script>
 * Brand order: ?brand=<id> in the URL, then the saved choice, then the default.
 * A real client project does not need this file: link brands/<client>/brand.css directly
 * and point the <img> tags at the client's logo files.
 */
(function () {
  var BRANDS = {
    lakeshore:  'Lakeshore Health (blue)',
    ironbridge: 'Ironbridge Manufacturing (orange)',
    willow:     'Willow & Oak Law (green, serif)',
    brightline: 'Brightline Auto Group (yellow, light color)',
    _template:  'Template (copy this one)'
  };
  var KEY = 'ctms-wl-brand';
  var param = new URLSearchParams(location.search).get('brand');
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var id = BRANDS[param] ? param : (BRANDS[saved] ? saved : 'lakeshore');
  try { localStorage.setItem(KEY, id); } catch (e) {}
  var base = 'brands/' + id + '/';
  window.WL_BRAND = { id: id, base: base, brands: BRANDS };

  /* Render-blocking so the page never flashes the CTMS colors first. */
  document.write('<link rel="stylesheet" id="brand-css" href="' + base + 'brand.css">');

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('img[data-logo]').forEach(function (img) {
      var v = img.getAttribute('data-logo');
      img.src = base + (v === 'mark' ? 'mark.svg' : 'logo-' + v + '.svg');
    });
    var name = BRANDS[id].replace(/ \(.*\)$/, '').replace('Template', 'Client Name');
    document.querySelectorAll('[data-brand-name]').forEach(function (el) { el.textContent = name; });
    var icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = base + 'mark.svg';
    var sel = document.getElementById('wl-brand');
    if (sel) {
      Object.keys(BRANDS).forEach(function (k) {
        var o = document.createElement('option');
        o.value = k; o.textContent = BRANDS[k]; o.selected = k === id;
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () {
        try { localStorage.setItem(KEY, sel.value); } catch (e) {}
        var u = new URL(location.href);
        u.searchParams.set('brand', sel.value);
        location.href = u.toString();
      });
    }
    /* Keep the brand when moving between sample pages */
    document.querySelectorAll('a[data-wl-link]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href);
      u.searchParams.set('brand', id);
      a.href = u.toString();
    });
  });
})();
