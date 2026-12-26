/* macloud-ui check.js · MIT. Paste in the browser console on the finished page. Prints what to fix; prints "clean" when nothing is found. */
(() => {
  const out = [], vis = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getClientRects().length, all = [...document.body.querySelectorAll('*')].filter(vis);
  const name = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '') + ' "' + (e.innerText || e.value || '').trim().slice(0, 24) + '"';
  const rgb = c => (c.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number), lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const back = e => { const stack = []; for (; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== 'none' && /gradient|url/.test(s.backgroundImage) && !/^(select|input)$/i.test(e.tagName)) return null; const c = rgb(s.backgroundColor), a = c[3] ?? 1; if (a) stack.push([c, a]); if (a === 1) break; } return stack.reverse().reduce((b, [c, a]) => b.map((v, i) => v * (1 - a) + c[i] * a), [255, 255, 255]); };
  if (document.documentElement.scrollWidth > innerWidth) out.push(['Page scrolls sideways', document.documentElement.scrollWidth + ' > ' + innerWidth]);
  let solid = 0;
  for (const e of all) {
    const s = getComputedStyle(e), text = [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim());
    if (/auto|scroll/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1) out.push(['Scrolls sideways', name(e)]);
    if (text) {
      if (parseFloat(s.fontSize) < 12) out.push(['Text below 12px', name(e)]);
      if (+s.fontWeight > 500) out.push(['Heavier than 500', name(e)]);
      const b = e.closest('svg') ? null : back(e); if (b && !e.closest(':disabled')) { const c = rgb(s.color), a = c[3] ?? 1, f = b.map((v, i) => v * (1 - a) + c[i] * a), [x, y] = [lum(f), lum(b)].sort((m, n) => n - m), r = (x + .05) / (y + .05); if (r < (parseFloat(s.fontSize) >= 24 ? 3 : 4.5)) out.push(['Contrast ' + r.toFixed(1), name(e)]); }
    }
    if (e.matches('button, a[href], input, select, textarea, [role=button]')) {
      const label = e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.title || e.innerText?.trim() || [...(e.labels || [])].map(l => l.innerText.trim()).join('');
      if (!label) out.push(['Control without a name', name(e)]);
      if (e.tagName === 'BUTTON' && !e.closest('dialog, table') && lum(back(e) || [255, 255, 255]) < .05 && e.offsetWidth > 40) solid++;
      if (e.scrollWidth > e.clientWidth + 2 && /BUTTON|^A$/.test(e.tagName)) out.push(['Label cut off', name(e)]);
    }
  }
  if (solid > 1) out.push(['More than one solid button', solid]);
  out.length ? console.table(out) : console.log('macloud-ui: clean'); return out;
})();
