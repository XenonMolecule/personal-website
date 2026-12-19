// Interactivity for the homepage: phone menu, News More, Publications (Selected/All, search,
// filters, author lists, Abstract/BibTeX popup), Open Source Selected/All, and Talks folding.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* phone menu: picking a link closes it */
{
  const top = $('#top'), btn = $('#menubtn');
  const set = (open) => {
    top.classList.toggle('navopen', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  btn?.addEventListener('click', () => set(!top.classList.contains('navopen')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => set(false)));
}

/* News: Older news opens the rest in a capped, scrolling box */
{
  const sec = $('#news'), more = $('#news-more');
  more?.addEventListener('click', () => {
    const open = sec.classList.toggle('nopen');
    $$('.news li', sec).forEach((li, i) => li.classList.toggle('hide', !open && i >= 5));
    more.textContent = open ? 'Hide older news' : 'Older news';
    more.setAttribute('aria-expanded', String(open));
  });
}

/* Publications */
{
  const sec = $('#publications');
  if (sec) {
    const data = JSON.parse($('#pubs-data').textContent);
    const selList = $('#pubs-sel'), allList = $('#pubs-all'), empty = $('#pubs-empty');
    const countEl = $('#pubs-count'), filters = $('#pubs-filters'), fbtn = $('#pubs-fbtn'), fcount = $('#pubs-fcount');
    const qin = $('#pubs-q'), sbox = qin.closest('.sbox'), hslot = $('#pubs-hslot'), tslot = $('#pubs-tslot');
    const total = $$('.pub', allList).length;
    const fsel = { topic: '', year: '' };
    let tab = 'sel', words = [];

    // the search box sits in the heading on desktop, beside the Filters button on phones
    const narrow = matchMedia('(max-width: 640px)');
    const place = () => { const slot = narrow.matches ? tslot : hslot; if (sbox.parentNode !== slot) slot.prepend(sbox); };
    narrow.addEventListener('change', place);
    place();

    const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    function unmark(root) {
      $$('mark', root).forEach((m) => m.replaceWith(...m.childNodes));
      root.normalize();
    }
    function markText(root, re) {
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (n.parentElement.closest('button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
      });
      const nodes = [];
      while (tw.nextNode()) nodes.push(tw.currentNode);
      for (const n of nodes) {
        const t = n.nodeValue;
        re.lastIndex = 0;
        if (!re.test(t)) continue;
        const frag = document.createDocumentFragment();
        let last = 0;
        t.replace(re, (m, _g, off) => {
          frag.append(t.slice(last, off));
          const mk = document.createElement('mark');
          mk.textContent = m;
          frag.append(mk);
          last = off + m.length;
          return m;
        });
        frag.append(t.slice(last));
        n.replaceWith(frag);
      }
    }
    const hlTargets = $$('.t a, .a, .v', allList);

    function matches(a) {
      if (fsel.topic && !a.dataset.topics.split('|').includes(fsel.topic)) return false;
      if (fsel.year && a.dataset.year !== fsel.year) return false;
      return words.every((w) => a.dataset.hay.includes(w));
    }
    function render() {
      sec.classList.toggle('tab-sel', tab === 'sel');
      $$('.tab', sec).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
      selList.hidden = tab !== 'sel';
      allList.hidden = tab !== 'all';
      let n = 0;
      for (const g of $$('.group', allList)) {
        let any = false;
        for (const a of $$('.pub', g)) {
          const ok = matches(a);
          a.hidden = !ok;
          if (ok) { any = true; n++; }
        }
        g.hidden = !any;
      }
      empty.hidden = n > 0;
      const active = tab === 'all' && (words.length || fsel.topic || fsel.year);
      countEl.innerHTML = active ? `${n} of ${total} papers \u00b7 <button type="button" class="linkbtn" data-clear>Clear</button>` : '';
      const nf = (fsel.topic ? 1 : 0) + (fsel.year ? 1 : 0);
      fcount.textContent = nf || '';
      fbtn.classList.toggle('on', nf > 0);
      $$('[data-f]', filters).forEach((b) => b.setAttribute('aria-pressed', String(fsel[b.dataset.f] === b.dataset.fv)));
      hlTargets.forEach(unmark);
      if (words.length) {
        const re = new RegExp('(' + words.map(reEsc).join('|') + ')', 'gi');
        hlTargets.forEach((el) => markText(el, re));
      }
    }
    function clearAll() {
      fsel.topic = fsel.year = '';
      qin.value = '';
      words = [];
      render();
    }
    qin.addEventListener('input', () => {
      words = qin.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (words.length && tab !== 'all') tab = 'all';
      render();
    });

    // popup for Abstract and BibTeX
    const dlg = $('#pubs-pop');
    let opener = null;
    function openPop(btn) {
      const [kind, id] = btn.dataset.d.split(':');
      const p = data[id];
      if (!p) return;
      dlg.innerHTML =
        `<div class="pophead"><div><div class="popk">${kind === 'abs' ? 'Abstract' : 'BibTeX'}</div><div class="popt" id="popt">${esc(p.title)}</div></div>` +
        `<button type="button" class="popx" data-popclose aria-label="Close"><svg aria-hidden="true"><use href="#i-close"/></svg></button></div>` +
        `<div class="popbody">${kind === 'abs' ? `<p>${esc(p.abstract)}</p>` : `<pre>${esc(p.bib)}</pre>`}</div>` +
        (kind === 'bib' ? `<div class="popfoot"><button type="button" class="copy2" data-copy="${esc(id)}"><svg aria-hidden="true"><use href="#i-copy"/></svg><span>Copy</span></button></div>` : '');
      opener = btn;
      btn.setAttribute('aria-expanded', 'true');
      dlg.showModal();
      $('.popx', dlg).focus();
    }
    dlg.addEventListener('close', () => {
      if (opener) { opener.setAttribute('aria-expanded', 'false'); opener.focus(); }
      opener = null;
      dlg.innerHTML = '';
    });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-popclose]')) { dlg.close(); return; }
      const c = e.target.closest('[data-copy]');
      if (!c) return;
      const label = c.querySelector('span');
      const done = (t) => { label.textContent = t; setTimeout(() => { label.textContent = 'Copy'; }, 1800); };
      const fallback = () => {
        const r = document.createRange();
        r.selectNodeContents($('pre', dlg));
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
        done('Press \u2318C');
      };
      const bib = data[c.dataset.copy]?.bib ?? '';
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(bib).then(() => done('Copied'), fallback);
      else fallback();
    });

    sec.addEventListener('click', (e) => {
      const t = e.target.closest('.tab');
      if (t) { tab = t.dataset.tab; render(); return; }
      const f = e.target.closest('[data-f]');
      if (f) { fsel[f.dataset.f] = f.dataset.fv; render(); return; }
      const x = e.target.closest('[data-x]');
      if (x) {
        const a = x.closest('.a');
        const open = a.classList.toggle('aopen');
        x.textContent = open ? 'fewer' : `all ${x.dataset.n}`;
        x.setAttribute('aria-expanded', String(open));
        return;
      }
      const d = e.target.closest('[data-d]');
      if (d) { openPop(d); return; }
      if (e.target.closest('[data-clear]')) { clearAll(); qin.focus(); return; }
      if (e.target.closest('#pubs-fbtn')) {
        const open = sec.classList.toggle('fopen');
        fbtn.setAttribute('aria-expanded', String(open));
      }
    });
  }
}

/* Open Source: Selected / All (only present once some entry is unselected) */
{
  const sec = $('#open-source');
  sec?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-osv]');
    if (!b) return;
    sec.classList.toggle('os-sel', b.dataset.osv === 'sel');
    $$('[data-osv]', sec).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
}

/* Talks: "+N more" opens one talk's places; More shows talks past the third */
{
  const sec = $('#talks');
  sec?.addEventListener('click', (e) => {
    const b = e.target.closest('.tpm');
    if (b) {
      const open = b.closest('.tgrp').classList.toggle('gopen');
      b.textContent = open ? 'less' : `+${b.dataset.rest} more`;
      b.setAttribute('aria-expanded', String(open));
      return;
    }
    const m = e.target.closest('#talks-more');
    if (m) {
      const open = m.getAttribute('aria-expanded') !== 'true';
      $$('.tgrp', sec).forEach((g, i) => g.classList.toggle('hide', !open && i >= 3));
      m.textContent = open ? 'Less' : 'More';
      m.setAttribute('aria-expanded', String(open));
    }
  });
}
