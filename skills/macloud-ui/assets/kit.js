/* macloud-ui kit.js · MIT · made by MaCloud. No dependencies. Everything hangs off window.MU. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)'), EASE = 'cubic-bezier(.22,1,.36,1)';
  const el = (tag, cls) => Object.assign(document.createElement(tag), { className: cls || '' });
  const esc = v => String(v).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  let mouse = false; // keyboard users get the result at once, without the slide
  addEventListener('pointerdown', () => mouse = true, true); addEventListener('keydown', () => mouse = false, true);
  const MU = window.MU = {};

  /* Move the selected block. box = .mu-nav or .mu-seg, to = the chosen child. Call it after you change aria-current / aria-pressed */
  MU.slide = (box, to) => {
    if (!to) return;
    let t = box.querySelector(':scope > .mu-thumb'), was = t && { x: t.offsetLeft, y: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight };
    if (!t) { t = el('i', 'mu-thumb'); box.prepend(t); box.classList.add('on'); }
    Object.assign(t.style, { left: to.offsetLeft + 'px', top: to.offsetTop + 'px', width: to.offsetWidth + 'px', height: to.offsetHeight + 'px' });
    if (was && was.w && mouse && !still.matches) t.animate([{ transform: `translate(${was.x - to.offsetLeft}px,${was.y - to.offsetTop}px) scale(${was.w / to.offsetWidth},${was.h / to.offsetHeight})` }, { transform: 'none' }], { duration: 180, easing: EASE });
  };
  /* Segments: <div class="mu-seg"><button data-v="all" aria-pressed="true">…  → fires "pick" with detail = data-v */
  MU.seg = box => {
    const on = () => box.querySelector('[aria-pressed="true"]');
    MU.slide(box, on()); new ResizeObserver(() => MU.slide(box, on())).observe(box);
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b === on()) return;
      on()?.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-pressed', 'true'); MU.slide(box, b);
      box.dispatchEvent(new CustomEvent('pick', { detail: b.dataset.v }));
    });
  };

  /* Dialog: Esc, the backdrop and [data-close] all ask first when the form was touched. Words: data-dirty / data-keep / data-drop */
  MU.open = d => {
    const f = d.querySelector('form'), ask = () => {
      if (!d.dirty) return d.close();
      const foot = d.querySelector('footer'); if (foot.hidden) return;
      const s = foot.cloneNode(false), msg = el('span'), keep = el('button', 'mu-btn end'), drop = el('button', 'mu-btn bad');
      msg.textContent = d.dataset.dirty || 'Changes are not saved'; keep.textContent = d.dataset.keep || 'Keep editing'; drop.textContent = d.dataset.drop || 'Discard';
      keep.type = drop.type = 'button'; s.className = 'mu-ask'; s.append(msg, keep, drop); foot.hidden = true; foot.style.display = 'none'; foot.after(s);
      const back = () => { s.remove(); foot.hidden = false; foot.style.display = ''; }; keep.onclick = back; drop.onclick = () => { back(); d.close(); }; keep.focus();
    };
    if (!d.ready) {
      d.ready = true; f?.addEventListener('input', () => d.dirty = true);
      d.addEventListener('cancel', e => { e.preventDefault(); ask(); });
      d.addEventListener('pointerdown', e => d.out = e.target === d); d.addEventListener('click', e => { if ((e.target === d && d.out) || e.target.closest('[data-close]')) ask(); });
    }
    d.dirty = false; d.showModal(); (d.querySelector('[autofocus], .body :is(input, select, textarea)') || d.querySelector('footer button'))?.focus();
  };

  /* Row menu: MU.menu(button, [['Copy', fn], null, ['Delete', fn, 'bad']]) */
  MU.menu = (at, items) => {
    const m = el('div', 'mu-menu'); m.popover = 'auto'; m.role = 'menu';
    for (const it of items) { if (!it) { m.append(el('hr')); continue; } const b = el('button', it[2]); b.type = 'button'; b.role = 'menuitem'; b.textContent = it[0]; b.onclick = () => { m.hidePopover(); it[1](); }; m.append(b); }
    (at.closest('dialog') || document.body).append(m); m.showPopover();
    const r = at.getBoundingClientRect(), up = r.bottom + m.offsetHeight + 12 > innerHeight;
    Object.assign(m.style, { left: Math.max(8, r.right - m.offsetWidth) + 'px', top: (up ? r.top - m.offsetHeight - 4 : r.bottom + 4) + 'px', transformOrigin: up ? '100% 100%' : '100% 0' });
    const list = [...m.querySelectorAll('button')]; if (!mouse) list[0].focus();
    m.addEventListener('keydown', e => { const s = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (s) { e.preventDefault(); list[(list.indexOf(document.activeElement) + s + list.length) % list.length].focus(); } });
    m.addEventListener('toggle', e => { if (e.newState === 'closed') m.remove(); });
  };

  /* Toast with undo: MU.toast('Order deleted', 'Undo', restore). Plain saves do not need one: use MU.done(button) */
  MU.toast = (text, act, fn) => {
    document.querySelector('.mu-toast')?.remove();
    const t = el('div', 'mu-toast'), s = el('span'); t.popover = 'manual'; t.role = 'status'; s.textContent = text; t.append(s);
    if (act) { const b = el('button'); b.textContent = act; b.onclick = () => { t.remove(); fn(); }; t.append(b); } else t.style.paddingRight = '14px';
    document.body.append(t); t.showPopover(); setTimeout(() => t.remove(), act ? 7000 : 3000);
  };
  /* The button itself says it worked: the label turns into a tick, the width stays. The label must be wrapped in a <span> */
  MU.done = b => { b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1200); };

  /* Line chart: MU.line(box, [{ x: 'Dec 1', y: 1200 }, …], v => '$' + v). The blue dot on the last point means "now".
     The scale starts at 0 and the area is filled; when all values are close together it zooms in and drops the fill */
  MU.line = (box, data, fmt = String) => {
    let first = true; box.classList.add('mu-line'); box.role = 'img';
    const draw = () => {
      const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
      const top = Math.max(...data.map(d => d.y)), low = Math.min(...data.map(d => d.y)), zero = low >= 0 && top - low > top * .2, max = top, min = zero ? 0 : low, raw = (max - min || max || 1) / 3, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find(k => k * p >= raw) * p;
      const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step || 1, L = 56, B = 24, T = 10, R = 12;
      const X = i => L + (W - L - R) * i / (data.length - 1), Y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
      let g = ''; for (let v = lo; v <= hi + step / 2; v += step) g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 10}" y="${Y(v) + 4}" text-anchor="end">${esc(fmt(v))}</text>`;
      const every = Math.ceil(data.length / Math.max(2, Math.floor((W - L) / 90))); data.forEach((d, i) => { if ((data.length - 1 - i) % every === 0) g += `<text x="${X(i)}" y="${H - 4}" text-anchor="${i === data.length - 1 ? 'end' : 'middle'}">${esc(d.x)}</text>`; });
      const pts = data.map((d, i) => X(i).toFixed(1) + ',' + Y(d.y).toFixed(1)).join(' '), n = data.length - 1;
      box.innerHTML = `<svg>${g}<g class="${first ? 'draw' : ''}">${zero ? `<polygon class="a" points="${L},${Y(lo)} ${pts} ${X(n)},${Y(lo)}"/>` : ''}<polyline class="l" points="${pts}"/></g><circle class="now" r="4" cx="${X(n)}" cy="${Y(data[n].y)}"/><g class="hv" visibility="hidden"><line class="hair" y1="${T}" y2="${H - B}"/><circle class="at" r="4"/></g></svg><div class="mu-tip" hidden></div>`; first = false;
      const hv = box.querySelector('.hv'), tip = box.querySelector('.mu-tip');
      box.onpointermove = e => { const i = Math.max(0, Math.min(n, Math.round((e.clientX - box.getBoundingClientRect().left - L) / (W - L - R) * n))), x = X(i), y = Y(data[i].y);
        hv.setAttribute('visibility', 'visible'); hv.firstChild.setAttribute('x1', x); hv.firstChild.setAttribute('x2', x); hv.lastChild.setAttribute('cx', x); hv.lastChild.setAttribute('cy', y);
        tip.hidden = false; tip.innerHTML = `<b>${esc(fmt(data[i].y))}</b>${esc(data[i].x)}`; tip.style.transform = `translate(${x + 12 + tip.offsetWidth > W ? x - 12 - tip.offsetWidth : x + 12}px,${Math.max(0, y - 52)}px)`; };
      box.onpointerleave = () => { hv.setAttribute('visibility', 'hidden'); tip.hidden = true; };
    };
    new ResizeObserver(draw).observe(box);
  };

  const start = () => { document.querySelectorAll('.mu-seg').forEach(MU.seg); document.querySelectorAll('.mu-nav').forEach(n => MU.slide(n, n.querySelector('[aria-current]')));
    addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input, textarea, select, dialog')) { const i = document.querySelector('.mu-find input'); if (i) { e.preventDefault(); i.focus(); } } }); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', start) : start();
})();
