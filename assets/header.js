/* Standard top header bar for open-source sites of the xexeo.github.io ecosystem.
 *
 * One file, one place to edit: each site loads
 *     <script src="https://xexeo.github.io/assets/header.js" defer></script>
 * and gets the same top identity bar: (GX) Geraldo Xexéo + links to xexeo.github.io and GitHub.
 *
 * Design notes:
 *  - Self-contained and isolated (`all: initial` + `#xexeo-topbar` scoped CSS).
 *  - Always mounts as the very first child of `<body>` (above `#modeltex-bar` if already present).
 *  - Idempotent: running twice does nothing.
 */
(function () {
  'use strict';
  if (document.getElementById('xexeo-topbar')) { return; }

  var pt = /^pt/i.test(document.documentElement.lang || '');
  var portalHref = pt ? 'https://xexeo.github.io/' : 'https://xexeo.github.io/en/';
  var portalLabel = pt ? 'Portal de Projetos' : 'Projects Hub';

  var css =
    '#xexeo-topbar{all:initial;display:block;box-sizing:border-box;width:100%;background:#0F2342;' +
    'border-bottom:1px solid rgba(255,255,255,.12);color:#E2E8F0;' +
    'font:13px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
    '#xexeo-topbar *{box-sizing:border-box}' +
    '#xexeo-topbar .xt-wrap{max-width:1180px;margin:0 auto;padding:6px 20px;display:flex;align-items:center;' +
    'justify-content:space-between;gap:12px;flex-wrap:wrap}' +
    '#xexeo-topbar .xt-brand{display:inline-flex;align-items:center;gap:9px;color:#FFFFFF;' +
    'text-decoration:none;font-weight:700;font-size:13.5px;letter-spacing:.01em}' +
    '#xexeo-topbar .xt-brand:hover .xt-name{color:#F5B763}' +
    '#xexeo-topbar .xt-gx{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;' +
    'border-radius:6px;background:linear-gradient(135deg,#1E3A6D,#0B1A33);border:1.5px solid #E08A2E;' +
    'color:#FFFFFF;font-weight:800;font-size:11px;letter-spacing:-.02em;flex-shrink:0}' +
    '#xexeo-topbar .xt-role{color:#94A3B8;font-weight:500;font-size:12px;margin-left:2px}' +
    '#xexeo-topbar .xt-links{display:inline-flex;align-items:center;gap:14px;flex-wrap:wrap}' +
    '#xexeo-topbar .xt-links a{color:#CBD5E1;text-decoration:none;font-size:12.5px;font-weight:600;' +
    'transition:color .15s}' +
    '#xexeo-topbar .xt-links a:hover{color:#F5B763;text-decoration:underline}' +
    '@media (max-width:600px){#xexeo-topbar .xt-role{display:none}#xexeo-topbar .xt-wrap{padding:6px 14px}}';

  var style = document.createElement('style');
  style.id = 'xexeo-topbar-style';
  style.textContent = css;

  var bar = document.createElement('div');
  bar.id = 'xexeo-topbar';
  bar.setAttribute('role', 'banner');
  bar.setAttribute('aria-label', pt ? 'Barra Geraldo Xexéo' : 'Geraldo Xexéo bar');
  bar.innerHTML =
    '<div class="xt-wrap">' +
      '<a class="xt-brand" href="' + portalHref + '">' +
        '<span class="xt-gx" aria-hidden="true">GX</span>' +
        '<span class="xt-name">Geraldo Xexéo</span>' +
        '<span class="xt-role">· PESC/COPPE/UFRJ</span>' +
      '</a>' +
      '<nav class="xt-links" aria-label="' + (pt ? 'Links de Geraldo Xexéo' : 'Geraldo Xexéo links') + '">' +
        '<a href="' + portalHref + '">' + portalLabel + ' (xexeo.github.io)</a>' +
        '<a href="https://github.com/xexeo" target="_blank" rel="noopener">GitHub ↗</a>' +
        '<a href="https://xexeo.net" target="_blank" rel="noopener">xexeo.net ↗</a>' +
      '</nav>' +
    '</div>';

  function mount() {
    if (document.getElementById('xexeo-topbar')) { return; }
    (document.head || document.documentElement).appendChild(style);
    if (document.body.firstChild) {
      document.body.insertBefore(bar, document.body.firstChild);
    } else {
      document.body.appendChild(bar);
    }
  }
  if (document.body) { mount(); } else { document.addEventListener('DOMContentLoaded', mount); }
})();
