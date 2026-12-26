// Menu, search, log out, corps picker and copy buttons
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const menu = $('#menu'), toggle = $('.mb1');
  toggle.onclick = () => toggle.setAttribute('aria-expanded', menu.classList.toggle('open'));
  $('#out').onclick = () => {
    try { localStorage.removeItem('jimsKit'); sessionStorage.removeItem('jimsKitBoot'); } catch (e) {}
    location.href = document.body.dataset.up || './';
  };

  // Save as: swaps every picture for its smaller copy, and shows what each one weighs
  const F = ['', 'jpg', 'webp', 'avif'], NAMES = { jpg: 'JPG', webp: 'WebP', avif: 'AVIF' }, pickF = $('#fm'), sayF = $('#fmsay');
  const HELP = { jpg: 'JPG: small, and opens anywhere. See-through parts get a plain background.', webp: 'WebP: small, and stays see-through. Fine for Discord and any browser.', avif: 'AVIF: the smallest, and stays see-through. Some older apps can’t open it.' };
  const weigh = n => n >= 995e3 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
  let fmt = ''; try { fmt = localStorage.jimsFormat || ''; } catch (e) {} if (!F.includes(fmt)) fmt = '';
  const format = (r = document) => {
    const S = window.JIMS_FILES.sizes, up = document.body.dataset.up;
    $$('a[download]', r).forEach(a => {
      const h = a.dataset.h || a.getAttribute('href').replace(/^\.\.\//, ''), z = S[h]; if (!z) return;
      if (!a.dataset.h) { a.dataset.h = h; a.dataset.d = a.getAttribute('download') || h.split('/').pop(); }
      const zip = h.endsWith('.zip');
      a.href = up + (!fmt ? h : zip ? h.replace('.zip', '-' + fmt + '.zip') : h.replace('kit/', 'kit/small/').replace(/\w+$/, fmt));
      a.download = !fmt ? a.dataset.d : zip ? a.dataset.d.replace('.zip', '-' + fmt + '.zip') : a.dataset.d.replace(/\w+$/, fmt);
      const size = weigh(z[F.indexOf(fmt)]), small = $('small', a), tag = a.closest('.quick') ? a.lastElementChild : a.closest('.gets') ? a : null;
      if (zip) { if (small) small.textContent = size; return; }
      if (!tag) return;
      const name = tag.dataset.n || (tag.dataset.n = tag.textContent);
      tag.textContent = (/^(PNG|JPG)$/.test(name) && fmt ? NAMES[fmt] : name) + ' '; tag.append(Object.assign(document.createElement('small'), { textContent: size }));
    });
  };
  const help = () => { sayF.hidden = !fmt; sayF.textContent = HELP[fmt] || ''; };
  pickF.value = fmt; pickF.onchange = () => { fmt = pickF.value; try { localStorage.jimsFormat = fmt; } catch (e) {} format(); help(); };
  format(); help();

  // Search
  const box = $('#q'), out = $('#res'), D = window.JIMS_FILES;
  const plain = s => s.toLowerCase().replace(/[’']/g, '');
  const rows = D.files.map(f => { const [p] = f[1].split(/[#?]/); return { f, name: plain(f[0]), all: plain([f[0], D.pages[p] || '', D.words[p] || '', f[4]].join(' ')) }; });
  const up = document.body.dataset.up;
  const link = p => { if (/^(https:|\/)/.test(p)) return p; if (D.folders.includes(p)) return up + p + '/'; const [a, h] = p.split('#'), [b, q] = a.split('?'); return up + b + '.html' + (q ? '?kind=' + q : '') + (h ? '#' + h : ''); };
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
  const find = () => {
    const w = plain(box.value).split(/\s+/).filter(Boolean); out.textContent = ''; out.hidden = !w.length; if (!w.length) return;
    // Drop a trailing s so "logos" finds "logo"
    const stem = w.map(x => x.length > 3 ? x.replace(/s$/, '') : x);
    const hit = rows.filter(r => stem.every(x => r.all.includes(x))).map(r => [stem.reduce((n, x) => n + (r.name.startsWith(x) ? 3 : r.name.includes(x) ? 2 : 0), 0), r.f]).sort((a, b) => b[0] - a[0]);
    const say = el('p', 'n', hit.length ? hit.length === 1 ? '1 match' : hit.length + ' matches' + (hit.length > 24 ? ', showing the first 24' : '') : 'Nothing by that name. It may be behind the kettle.'); say.setAttribute('role', 'status'); out.append(say);
    const ul = el('ul'); hit.slice(0, 24).forEach(([, [name, page, pic, files]]) => {
      const li = el('li'), th = el('span', 'th'), mid = el('div'), a = el('a', '', name), get = el('p', 'gets'), base = page.split(/[#?]/)[0];
      if (pic[0] === '#') th.style.background = pic; else if (pic) { const i = el('img'); i.src = up + pic; i.alt = ''; i.loading = 'lazy'; if (/-(ink|black)\./.test(pic)) th.classList.add('lt'); th.append(i); }
      a.href = link(page); mid.append(a); if (D.pages[base] && D.pages[base] !== name) mid.append(el('span', '', D.pages[base]));
      files.forEach(([h, d, t]) => { const x = el('a', '', t); x.href = up + h; x.download = d; get.append(x); });
      li.append(th, mid, get); ul.append(li);
    }); out.append(ul); format(ul);
  };
  box.oninput = find; box.onfocus = find;
  box.onkeydown = e => { if (e.key === 'Escape') { box.value = ''; find(); } };
  addEventListener('click', e => { if (!e.target.closest('.find')) out.hidden = true; });
  addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,select') && !/booting|gate/.test(document.documentElement.className)) { e.preventDefault(); box.focus(); } });

  // Ranks: one row of slides, five corps
  const slides = $('.rk'); let cur = 'medical';
  if (slides) $$('.cb button').forEach(b => b.onclick = () => {
    const to = b.dataset.corps; $$('.cb button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('li:not([data-rank=director])', slides).forEach(li => {
      $$('a', li).forEach(a => { ['href', 'download'].forEach(k => a.setAttribute(k, a.getAttribute(k).replace(cur + '-', to + '-'))); if (a.dataset.h) { a.dataset.h = a.dataset.h.replace(cur + '-', to + '-'); a.dataset.d = a.dataset.d.replace(cur + '-', to + '-'); } });
      const i = $('img', li); i.loading = 'eager'; i.src = i.getAttribute('src').replace(cur + '-', to + '-');
    }); cur = to; format(slides);
  });

  const copy = async t => { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } };
  $$('.sw2 button').forEach(b => b.onclick = async () => { $('.say2').textContent = await copy(b.dataset.hex) ? b.dataset.hex + ' copied' : 'Copy this: ' + b.dataset.hex; });
  addEventListener('click', async e => {
    const b = e.target.closest('[data-m],[data-c]'); if (!b) return;
    const was = b.dataset.o || (b.dataset.o = b.textContent);
    b.textContent = await copy(b.dataset.c || $('#m' + b.dataset.m).value) ? 'Copied' : 'Couldn’t copy';
    setTimeout(() => b.textContent = was, 1600);
  });
})();
