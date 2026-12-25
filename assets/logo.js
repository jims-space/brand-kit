// The header logo does something every now and then. Five things, shuffled. Never for anyone who has asked for less motion.
(() => {
  const svg = document.querySelector('header .logo svg, .sitebar svg, .lg svg, main>.logo svg');
  if (!svg || !svg.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const PENGUIN = `<g stroke="#0F1C31" fill="#0F1C31" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"><path fill="#C8973A" d="M36 112H60V120H30zM68 112H92L98 120H68z"/><path fill="#14181C" d="M64 18C92 18 100 46 102 74C104 102 88 115 64 115S24 102 26 74C28 46 36 18 64 18z"/><path fill="#14181C" d="M28 62L12 92L30 88zM100 62L116 92L98 88z"/></g><path fill="#C8973A" d="M36 112H60V120H30zM68 112H92L98 120H68z"/><path fill="#14181C" d="M64 18C92 18 100 46 102 74C104 102 88 115 64 115S24 102 26 74C28 46 36 18 64 18z"/><path fill="#14181C" d="M28 62L12 92L30 88zM100 62L116 92L98 88z"/><path fill="#D8D6CC" d="M64 52C84 46 90 66 88 84C87 102 78 109 64 109S41 102 40 84C38 66 44 46 64 52z"/><path fill="#4D86C6" d="M29 46C31 22 44 9 64 9S97 22 99 46z"/><path fill="#D8D6CC" d="M64.00 14.00L66.57 25.43L73.80 28.00L66.57 30.57L64.00 42.00L61.43 30.57L54.20 28.00L61.43 25.43Z"/><path fill="#0F1C31" d="M28 42H100V49H28z"/><circle cx="51" cy="61" r="5.5" fill="#14181C"/><circle cx="77" cy="61" r="5.5" fill="#14181C"/><path fill="#C8973A" d="M54 67H74L64 80z"/>`, MOWER = `<g stroke="#0F1C31" fill="#0F1C31" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"><path fill="#C8973A" d="M2 62L26 54V78L2 72L12 67z"/><path fill="#D8D6CC" d="M24 52H46V80H24z"/><path fill="#C0453B" d="M40 56H70V68H82L88 50H112L122 62V86H40z"/><path fill="#D8D6CC" d="M34 26H44L48 50H64V58H40z"/><path fill="none" stroke="#D8D6CC" stroke-width="6" d="M78 62L70 38M61 41L79 34"/></g><path fill="#C8973A" d="M2 62L26 54V78L2 72L12 67z"/><path fill="#D8D6CC" d="M24 52H46V80H24z"/><path fill="#C0453B" d="M40 56H70V68H82L88 50H112L122 62V86H40z"/><path fill="#D8D6CC" d="M34 26H44L48 50H64V58H40z"/><path fill="none" stroke="#D8D6CC" stroke-width="6" d="M78 62L70 38M61 41L79 34"/><circle cx="46" cy="94" r="25" fill="#0F1C31"/><circle cx="46" cy="94" r="21" fill="#14181C"/><circle cx="46" cy="94" r="9.450000000000001" fill="#D8D6CC"/><circle cx="106" cy="100" r="19" fill="#0F1C31"/><circle cx="106" cy="100" r="15" fill="#14181C"/><circle cx="106" cy="100" r="6.75" fill="#D8D6CC"/><path fill="#D8D6CC" d="M96 60H112V66H96z"/>`;
  const NS = 'http://www.w3.org/2000/svg', [shield, star, word] = svg.querySelectorAll('path'), CORPS = ['#C0453B', '#8576BC', '#C8973A', '#4F9A7C', '#4D86C6'];
  svg.style.overflow = 'visible';
  const make = (n, a, into = svg, before = null) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); into.insertBefore(e, before); return e; };
  // Each letter becomes its own shape, so they can move alone
  let letters = [];
  if (word) {
    const bits = word.getAttribute('d').match(/M[^M]+/g), g = make('g', { fill: word.getAttribute('fill') || 'currentColor' });
    letters = bits.map(d => make('path', { d }, g)); word.remove();
  }
  star.style.transformBox = 'fill-box'; star.style.transformOrigin = '50% 50%';
  const run = (e, frames, ms, o = {}) => e.animate(frames, { duration: ms, easing: 'ease-in-out', ...o }).finished.catch(() => {});
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const spin = (ms = 900) => run(star, [{ transform: 'none' }, { transform: 'rotate(180deg) scale(1.35)' }, { transform: 'rotate(360deg)' }], ms);
  const hop = (l, up = 34, ms = 420) => run(l, [{ transform: 'none' }, { transform: `translateY(${-up}px)` }, { transform: 'none' }], ms, { easing: 'cubic-bezier(.3,.6,.4,1)' });

  const acts = {
    // Roll call: the star spins, then everyone jumps in turn
    async rollcall() { spin(); await wait(300); await Promise.all(letters.map((l, i) => wait(i * 130).then(() => hop(l)))); await wait(500); },
    // Corps colours: a stripe runs through the name
    async corps() { spin(700); await Promise.all(letters.map((l, i) => run(l, [{ fill: 'currentColor' }, ...CORPS.map(c => ({ fill: c })), { fill: 'currentColor' }], 1500, { delay: i * 110, easing: 'linear' }))); await wait(700); },
    // Start-up: the outline draws itself, then fills from the top
    async startup() {
      const parts = [shield, ...letters], box = svg.viewBox.baseVal, id = 'jl' + Math.random().toString(36).slice(2), cp = make('clipPath', { id }), r = make('rect', { x: box.x - 4, y: box.y - 4, width: box.width + 8, height: box.height + 8 }, cp);
      const lines = parts.map(p => make('path', { d: p.getAttribute('d'), fill: 'none', stroke: '#8fbbe9', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1' }));
      parts.forEach(p => p.setAttribute('clip-path', `url(#${id})`)); r.style.transformOrigin = `0 ${box.y - 4}px`; r.style.transform = 'scaleY(0)';
      run(star, [{ transform: 'scale(0) rotate(-120deg)' }, { transform: 'none' }], 450);
      await Promise.all(lines.map((l, i) => run(l, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 1000, { delay: i * 90, fill: 'both' })));
      await run(r, [{ transform: 'scaleY(0)' }, { transform: 'none' }], 650, { easing: 'linear', fill: 'forwards' });
      parts.forEach(p => p.removeAttribute('clip-path')); lines.forEach(l => l.remove()); cp.remove();
    },
    // A penguin has a look over the top
    async penguin() {
      const id = 'jp' + Math.random().toString(36).slice(2), cp = make('clipPath', { id }); make('rect', { x: -90, y: -260, width: 180, height: 164 }, cp);
      const o = make('g', { 'clip-path': `url(#${id})` }, shield.parentNode, shield), g = make('g', {}, o); g.innerHTML = `<g transform="translate(-60 -92) scale(.94)">${PENGUIN}</g>`;
      const at = (y, x = 0) => ({ transform: `translate(${x}px,${y}px)` });
      await run(g, [at(10), at(-98)], 500, { fill: 'forwards' }); await wait(350);
      await run(g, [at(-98), at(-98, -14), at(-98, -14), at(-98, 14), at(-98, 14), at(-98)], 1700, { fill: 'forwards' }); spin(600);
      await run(g, [at(-98), at(10)], 260, { fill: 'forwards' }); o.remove(); cp.remove();
    },
    // The grass gets ideas, and somebody deals with it
    async mow() {
      const b = letters.map(l => l.getBBox()), x0 = b[0].x - 14, x1 = b.at(-1).x + b.at(-1).width + 14, y = 96, id = 'jm' + Math.random().toString(36).slice(2), cp = make('clipPath', { id }), keep = make('rect', { x: x0, y: 30, width: x1 - x0, height: 80 }, cp);
      let d = ''; for (let x = x0; x < x1; x += 7) { const h = 22 + (x * 37 % 17), l = (x * 13 % 9) - 4; d += `M${x} ${y}L${x + 3 + l} ${y - h}L${x + 7} ${y}Z`; }
      const o = make('g', { 'clip-path': `url(#${id})` }), grass = make('path', { d, fill: '#4F9A7C' }, o); grass.style.transformOrigin = `0 ${y}px`;
      await run(grass, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.15)' }, { transform: 'none' }], 900);
      const m = make('g', {}); m.innerHTML = `<g transform="translate(0 ${y - 106}) scale(.94)">${MOWER}</g>`;
      const ms = 2600, from = x0 - 130, to = x1 + 30; b.forEach((q, i) => wait((q.x - from) / (to - from) * ms - 60).then(() => hop(letters[i], 26, 460)));
      const t0 = performance.now(), cut = t => { const k = Math.min(1, (t - t0) / ms), x = from + (to - from) * k; m.setAttribute('transform', `translate(${x} ${Math.sin(t / 28) * 1.6})`); const c = Math.min(x1, Math.max(x0, x + 60)); keep.setAttribute('x', c); keep.setAttribute('width', x1 - c); if (k < 1) requestAnimationFrame(cut); };
      requestAnimationFrame(cut); await wait(ms); await run(m, [{ opacity: 1 }, { opacity: 0 }], 220, { fill: 'forwards' }); m.remove(); o.remove(); cp.remove();
    }
  };
  const names = letters.length ? ['mow', 'penguin', 'rollcall', 'startup', 'corps'] : ['penguin', 'startup']; let queue = [], busy = false, last;
  const next = () => { if (!queue.length) { queue = [...names].sort(() => Math.random() - .5); if (queue.at(-1) === last && queue.length > 1) queue.reverse(); } return last = queue.pop(); };
  const play = async n => { if (busy) return; busy = true; try { await acts[n || next()](); } finally { busy = false; } };
  const seen = () => { const r = svg.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.width && !document.documentElement.classList.contains('boot') && !document.documentElement.classList.contains('booting'); };
  const later = ms => setTimeout(async () => { if (seen()) await play(); later(24e3 + Math.random() * 22e3); }, ms);
  later(6e3);
  svg.parentNode.addEventListener('mouseenter', () => play());
  svg.jims = play;
})();
