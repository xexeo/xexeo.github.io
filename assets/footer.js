/* Standard footer for every site of the xexeo.github.io family.
 *
 * One file, one place to edit: each site only loads
 *     <script src="https://xexeo.github.io/assets/footer.js" defer></script>
 * and gets the same footer: the LUDES, PESC and LINE logos plus the signature of the author.
 *
 * Design notes
 *  - Self-contained and isolated: `all: initial` on the container and id-based selectors, so the
 *    host site's CSS (dark themes, `img { max-width }`, link colours) cannot change it.
 *  - The logos are pre-trimmed and scaled to the same visual area, not the same height, so a squarer
 *    logo (PESC) weighs as much as the wide ones. Displayed size is set here, from assets/footer/*.png
 *    (files are 2x for sharp rendering on high-density screens).
 *  - Idempotent: running twice, or on a page that already has the footer, does nothing.
 */
(function () {
  'use strict';
  if (document.getElementById('xexeo-footer')) { return; }

  var script = document.currentScript || document.querySelector('script[src$="footer.js"]');
  var base = script && script.src ? script.src.replace(/footer\.js.*$/, '') : 'https://xexeo.github.io/assets/';
  var pt = /^pt/i.test(document.documentElement.lang || '');

  // Older per-site signatures (replaced by this footer).
  Array.prototype.forEach.call(document.querySelectorAll('.xexeo-signature'), function (n) { n.parentNode.removeChild(n); });

  var logos = [
    { k: 'ludes', w: 206, h: 53, href: 'https://ludes.cos.ufrj.br', alt: 'LUDES — Laboratório de Ludologia, Engenharia e Simulação' },
    { k: 'pesc',  w: 146, h: 75, href: 'https://www.cos.ufrj.br',   alt: 'PESC/COPPE/UFRJ — Programa de Engenharia de Sistemas e Computação' },
    { k: 'line',  w: 189, h: 58, href: 'https://line.cos.ufrj.br',  alt: 'LINE — Laboratório de Tratamento da Informação Não Estruturada' }
  ];

  var css =
    '#xexeo-footer{all:initial;display:block;box-sizing:border-box;width:100%;background:#fff;border-top:1px solid #E2E8F0;' +
    'padding:28px 16px 22px;text-align:center;font:14px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#475569}' +
    '#xexeo-footer *{box-sizing:border-box}' +
    '#xexeo-footer .xf-logos{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:22px 44px;margin:0 0 18px;padding:0}' +
    '#xexeo-footer .xf-logos a{display:inline-flex;align-items:center;justify-content:center;border:0;opacity:.92;transition:opacity .15s}' +
    '#xexeo-footer .xf-logos a:hover{opacity:1}' +
    '#xexeo-footer .xf-logos img{display:block;max-width:100%;height:auto;margin:0;padding:0;border:0;box-shadow:none;background:none}' +
    '#xexeo-footer p{margin:2px 0;padding:0;color:#475569;font-size:14px}' +
    '#xexeo-footer .xf-inst{font-size:12.5px;color:#64748B}' +
    '#xexeo-footer a{color:#0F172A;font-weight:700;text-decoration:none}' +
    '#xexeo-footer p a:hover{text-decoration:underline}' +
    '@media (max-width:520px){#xexeo-footer .xf-logos{gap:18px 28px}}';

  var style = document.createElement('style');
  style.textContent = css;

  var box = document.createElement('div');
  box.id = 'xexeo-footer';
  box.setAttribute('role', 'contentinfo');

  var row = document.createElement('div');
  row.className = 'xf-logos';
  logos.forEach(function (l) {
    var a = document.createElement('a');
    a.href = l.href; a.target = '_blank'; a.rel = 'noopener'; a.title = l.alt;
    var img = document.createElement('img');
    img.src = base + 'footer/' + l.k + '.png';
    img.alt = l.alt; img.width = l.w; img.height = l.h; img.loading = 'lazy';
    img.style.width = l.w + 'px';           // keeps the equal-area proportions
    a.appendChild(img); row.appendChild(a);
  });
  box.appendChild(row);

  var sign = document.createElement('p');
  sign.innerHTML = '© 2026 <a href="https://xexeo.net" target="_blank" rel="noopener">Geraldo Xexéo</a> · ' +
                   '<a href="https://xexeo.github.io/" target="_blank" rel="noopener">xexeo.github.io</a>';
  box.appendChild(sign);

  var inst = document.createElement('p');
  inst.className = 'xf-inst';
  inst.textContent = pt
    ? 'Programa de Engenharia de Sistemas e Computação · COPPE · Universidade Federal do Rio de Janeiro'
    : 'Systems Engineering and Computer Science Program (PESC) · COPPE · Federal University of Rio de Janeiro';
  box.appendChild(inst);

  function mount() { document.body.appendChild(style); document.body.appendChild(box); }
  if (document.body) { mount(); } else { document.addEventListener('DOMContentLoaded', mount); }
})();
