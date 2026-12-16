/* Correcteur de textes (formateur) — module commun aux quatre formations.
 * Copie exacte dans chaque formation (modèle : chariot élévateur, app/correcteur.js). Ne dépend d'aucun autre fichier.
 * Réglages › Avancé › « Corriger les textes » : un clic sur un texte le rend modifiable. Les corrections sont gardées
 * dans le navigateur (localStorage) puis exportées en un fichier Markdown (formation, version, avant, après, endroit),
 * avec les mêmes données en JSON à la fin du fichier, pour les appliquer aux sources.
 * Balise : <script src="app/correcteur.js" data-formation="Pont roulant" defer></script>
 */
(() => {
  'use strict';
  const me = document.currentScript;
  const FORMATION = (me && me.dataset.formation) || document.title;
  const DEPOT = location.pathname.split('/').filter(Boolean)[0] || 'local';
  const KEY = 'correcteur:' + DEPOT;
  const KEY_ON = 'correcteur-actif:' + DEPOT;
  const version = () => {
    for (const s of document.scripts) { const m = /[?&]v=([\w.-]+)/.exec(s.src); if (m) return m[1]; }
    return 'inconnue';
  };

  let data = { corrections: [] };
  try { data = JSON.parse(localStorage.getItem(KEY)) || data; } catch (e) { /* stockage indisponible */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* plein ou bloqué */ } refresh(); };
  let on = false;
  try { on = localStorage.getItem(KEY_ON) === '1'; } catch (e) { /* */ }

  // ---------- style ----------
  const css = document.createElement('style');
  css.textContent = `
  body.corr-on [data-corr-edit] { outline: 2px solid #e0a020 !important; outline-offset: 2px; background: rgba(255, 230, 150, .25); cursor: text; }
  body.corr-on .corr-done { box-shadow: inset 0 -0.35em 0 rgba(255, 200, 60, .45); }
  body.corr-on .corr-hover { outline: 1px dashed #e0a020 !important; outline-offset: 2px; cursor: text; }
  #corr-bar { position: fixed; left: 50%; bottom: 10px; transform: translateX(-50%); z-index: 2147483000; display: flex; gap: 6px; align-items: center;
    flex-wrap: wrap; justify-content: center; max-width: calc(100vw - 16px); background: #1d2733; color: #f2f5f8; border: 2px solid #e0a020;
    border-radius: 10px; padding: 6px 10px; font: 600 14px/1.3 system-ui, sans-serif; box-shadow: 0 6px 24px rgba(0, 0, 0, .45); }
  #corr-bar button { font: inherit; border: 0; border-radius: 7px; padding: 5px 10px; cursor: pointer; background: #33414f; color: #f2f5f8; }
  #corr-bar button.go { background: #e0a020; color: #1a1a1a; }
  #corr-bar .n { padding: 0 4px; }
  #corr-list { position: fixed; inset: 0; z-index: 2147483001; background: rgba(10, 15, 20, .6); display: flex; align-items: center; justify-content: center; }
  #corr-list .box { width: min(760px, calc(100vw - 20px)); max-height: 86vh; overflow: auto; background: #fff; color: #16222e; border-radius: 10px;
    padding: 16px 18px; font: 15px/1.45 system-ui, sans-serif; }
  #corr-list h2 { margin: 0 0 10px; font-size: 18px; }
  #corr-list ol { margin: 0; padding-left: 1.4em; }
  #corr-list li { margin: 0 0 12px; }
  #corr-list .ctx { color: #5a6a79; font-size: 13px; }
  #corr-list del { background: #fde2e1; text-decoration: line-through; }
  #corr-list ins { background: #dff3e3; text-decoration: none; }
  #corr-list .row { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; flex-wrap: wrap; }
  #corr-list button { font: inherit; border: 1px solid #b9c4ce; background: #f3f6f9; border-radius: 7px; padding: 5px 10px; cursor: pointer; }
  #corr-list button.go { background: #e0a020; border-color: #e0a020; font-weight: 700; }
  .corr-set p { margin: 4px 0 8px; }
  .corr-set .corr-btns { display: flex; gap: 8px; flex-wrap: wrap; }`;
  document.head.appendChild(css);

  // ---------- quel élément est un « texte » ----------
  const INLINE = /^(SPAN|B|STRONG|I|EM|SMALL|U|CODE|MARK|SUB|SUP|ABBR|BR|KBD|Q|S)$/;
  const SKIP = '#corr-bar, #corr-list, .corr-set, svg, canvas, input, select, textarea, button, a[href], [role="button"], summary, label, script, style';
  function textBlock(el) {
    if (!(el instanceof Element) || el.closest(SKIP)) return null;
    while (el && INLINE.test(el.tagName) && el.parentElement && el.parentElement !== document.body) el = el.parentElement;
    if (!el || el === document.body || el.closest(SKIP)) return null;
    const t = el.innerText.trim();
    if (!t || t.length > 2000) return null;
    // un bloc qui contient d'autres blocs n'est pas un texte : on modifie le bloc le plus petit
    for (const c of el.children) if (!INLINE.test(c.tagName) && c.innerText && c.innerText.trim()) return null;
    return el;
  }
  const norm = t => t.replace(/\s+/g, ' ').trim();
  // mise en forme gardée : gras, italique, retour de ligne ; tout le reste devient du texte
  function cleanHtml(el) {
    const out = [];
    (function walk(n) {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) out.push(c.nodeValue.replace(/[&<>]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[x]));
        else if (c.nodeType === 1) {
          const t = c.tagName === 'STRONG' ? 'B' : c.tagName === 'EM' ? 'I' : c.tagName;
          if (t === 'BR') out.push('<br>');
          else if (t === 'B' || t === 'I') { out.push(`<${t.toLowerCase()}>`); walk(c); out.push(`</${t.toLowerCase()}>`); }
          else walk(c);
        }
      }
    })(el);
    return out.join('');
  }

  // ---------- endroit (pour retrouver le texte) ----------
  function where(el) {
    const parts = [];
    const vis = e => e && e.offsetParent !== null;
    const tab = [...document.querySelectorAll('.tab.active, section.tab:not(.hidden), .screen:not(.hidden)')].filter(vis).pop();
    const tt = tab && tab.querySelector('h1, h2, .tab-title');
    if (tt && norm(tt.textContent)) parts.push(norm(tt.textContent));
    let e = el;
    while (e && e !== document.body) {
      let s = e.previousElementSibling;
      while (s) { if (/^H[1-4]$/.test(s.tagName) && norm(s.textContent)) { parts.push(norm(s.textContent)); e = null; break; } s = s.previousElementSibling; }
      if (!e) break;
      const h = e.parentElement && e.parentElement.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > header h2, :scope > header h3');
      if (h && h !== el && !h.contains(el) && norm(h.textContent)) { parts.push(norm(h.textContent)); break; }
      e = e.parentElement;
    }
    const uniq = parts.filter((p, i) => p && parts.indexOf(p) === i && p !== norm(el.innerText));
    return uniq.join(' › ').slice(0, 200) || '(page)';
  }

  // ---------- édition ----------
  let cur = null, before = '', beforeHtml = '';
  function start(el, x, y) {
    if (cur) stop(true);
    cur = el;
    before = el.dataset.corrOrig || el.innerText.trim();
    beforeHtml = el.innerHTML;
    el.dataset.corrEdit = '1';
    el.contentEditable = 'true';
    el.spellcheck = true;
    el.focus();
    // curseur à l'endroit touché (sinon à la fin du texte)
    let r = null;
    if (x != null && document.caretRangeFromPoint) r = document.caretRangeFromPoint(x, y);
    else if (x != null && document.caretPositionFromPoint) { const q = document.caretPositionFromPoint(x, y); if (q) { r = document.createRange(); r.setStart(q.offsetNode, q.offset); } }
    if (!r || !el.contains(r.startContainer)) { r = document.createRange(); r.selectNodeContents(el); r.collapse(false); }
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }
  function stop(keep) {
    const el = cur; if (!el) return;
    cur = null;
    el.removeAttribute('contenteditable'); delete el.dataset.corrEdit;
    if (!keep) { el.innerHTML = beforeHtml; return; }
    const after = el.innerText.replace(/\n{3,}/g, '\n\n').trim();
    const i = data.corrections.findIndex(c => norm(c.avant) === norm(before));
    if (norm(after) === norm(before)) {
      if (i >= 0) { data.corrections.splice(i, 1); save(); }
      delete el.dataset.corrOrig; el.classList.remove('corr-done');
      return;
    }
    const c = { avant: before, apres: after, apresHtml: cleanHtml(el), endroit: where(el), version: version(), date: new Date().toISOString() };
    if (i >= 0) data.corrections[i] = Object.assign(data.corrections[i], { apres: after, apresHtml: c.apresHtml, version: c.version, date: c.date });
    else data.corrections.push(c);
    el.dataset.corrOrig = before; el.classList.add('corr-done');
    save();
  }
  document.addEventListener('click', e => {
    if (!on) return;
    if (cur && cur.contains(e.target)) return;
    const el = textBlock(e.target);
    if (cur && !el) { stop(true); return; }
    if (!el) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    start(el, e.clientX, e.clientY);
  }, true);
  // les touches tapées dans un texte ne doivent pas piloter la formation
  for (const t of ['keydown', 'keyup', 'keypress']) window.addEventListener(t, e => {
    if (!cur) return;
    e.stopImmediatePropagation(); e.stopPropagation();
    if (t !== 'keydown') return;
    if (e.key === 'Escape') { e.preventDefault(); stop(false); }
    else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); stop(true); }
  }, true);
  document.addEventListener('focusout', e => { if (cur && e.target === cur) setTimeout(() => { if (cur && document.activeElement !== cur) stop(true); }, 0); });
  let hov = null;
  document.addEventListener('mouseover', e => {
    if (!on) return;
    const el = textBlock(e.target);
    if (hov && hov !== el) hov.classList.remove('corr-hover');
    hov = el; if (el && el !== cur) el.classList.add('corr-hover');
  }, true);

  // ---------- montrer les corrections déjà faites quand le texte réapparaît ----------
  let pend = 0;
  function reapply() {
    pend = 0;
    if (!on || !data.corrections.length || document.hidden) return;
    const map = new Map(data.corrections.map(c => [norm(c.avant).slice(0, 40), c]));
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = norm(n.nodeValue); if (t.length < 2) continue;
      for (const [k, c] of map) {
        if (!(k.startsWith(t.slice(0, 40)) || t.startsWith(k.slice(0, Math.min(k.length, 40))))) continue;
        const el = textBlock(n.parentElement);
        if (!el || seen.has(el) || el === cur || el.dataset.corrOrig) continue;
        if (norm(el.innerText) !== norm(c.avant)) continue;
        seen.add(el);
        el.dataset.corrOrig = c.avant; if (c.apresHtml) el.innerHTML = c.apresHtml; else el.innerText = c.apres; el.classList.add('corr-done');
      }
    }
  }
  new MutationObserver(() => { if (on && !pend) pend = setTimeout(reapply, 400); })
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  // ---------- barre, liste, export ----------
  let bar = null;
  function setOn(v) {
    on = v;
    try { localStorage.setItem(KEY_ON, v ? '1' : '0'); } catch (e) { /* */ }
    document.body.classList.toggle('corr-on', on);
    if (!on && cur) stop(true);
    if (!on) for (const el of document.querySelectorAll('.corr-hover')) el.classList.remove('corr-hover');
    if (on) reapply();
    refresh();
  }
  function refresh() {
    const n = data.corrections.length;
    const label = `${n} correction${n > 1 ? 's' : ''}`;
    for (const el of document.querySelectorAll('.corr-count')) el.textContent = label;
    for (const el of document.querySelectorAll('.corr-toggle')) el.textContent = on ? 'Terminer les corrections' : 'Corriger les textes';
    if (on && !bar) {
      bar = document.createElement('div'); bar.id = 'corr-bar';
      bar.innerHTML = '<span>✎ Touchez un texte pour le corriger.</span><span class="n corr-count"></span>'
        + '<button type="button" data-c="list">Voir</button><button type="button" class="go" data-c="export">Exporter</button><button type="button" data-c="off">Terminer</button>';
      bar.addEventListener('click', act);
      document.body.appendChild(bar);
      refresh();
    } else if (!on && bar) { bar.remove(); bar = null; }
  }
  function act(e) {
    const b = e.target.closest('[data-c]'); if (!b) return;
    e.stopPropagation();
    const c = b.dataset.c;
    if (c === 'list') showList();
    else if (c === 'export') exporter();
    else if (c === 'off') setOn(false);
    else if (c === 'on') setOn(!on);
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function showList() {
    const box = document.createElement('div'); box.id = 'corr-list';
    const items = data.corrections.map((c, i) => `<li><div class="ctx">${esc(c.endroit)} · version ${esc(c.version)}</div>
      <del>${esc(c.avant)}</del><br><ins>${esc(c.apres)}</ins> <button type="button" data-del="${i}">Retirer</button></li>`).join('');
    box.innerHTML = `<div class="box"><h2>Corrections de texte : ${esc(FORMATION)}</h2>
      ${items ? `<ol>${items}</ol>` : '<p>Aucune correction pour le moment.</p>'}
      <div class="row"><button type="button" data-x="clear">Tout effacer</button><button type="button" data-x="close">Fermer</button><button type="button" class="go" data-x="export">Exporter</button></div></div>`;
    box.addEventListener('click', e => {
      e.stopPropagation();
      const d = e.target.closest('[data-del]'), x = e.target.closest('[data-x]');
      if (e.target === box || (x && x.dataset.x === 'close')) box.remove();
      else if (d) { data.corrections.splice(+d.dataset.del, 1); save(); box.remove(); showList(); }
      else if (x && x.dataset.x === 'export') exporter();
      else if (x && x.dataset.x === 'clear' && confirm('Effacer toutes les corrections gardées dans ce navigateur ?')) { data.corrections = []; save(); box.remove(); }
    });
    document.body.appendChild(box);
  }
  const quote = t => t.split('\n').map(l => '> ' + l).join('\n');
  function exporter() {
    if (cur) stop(true);
    const v = version(), now = new Date();
    const jour = now.toLocaleDateString('fr-CA'), heure = now.toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });
    const versions = [...new Set(data.corrections.map(c => c.version))].join(', ') || v;
    let md = `# Corrections de texte : ${FORMATION}\n\n`
      + `- Formation : ${FORMATION} (${DEPOT})\n- Version affichée à l'export : ${v}\n- Versions où les corrections ont été faites : ${versions}\n`
      + `- Adresse : ${location.origin}${location.pathname}\n- Exporté le : ${jour} à ${heure}\n- Nombre de corrections : ${data.corrections.length}\n\n`
      + `Chaque correction donne le texte tel qu'il était affiché (Avant) et le texte voulu (Après). `
      + `Si le texte a changé depuis cette version, la correction est à ajuster au texte actuel.\n`;
    data.corrections.forEach((c, i) => {
      md += `\n## ${i + 1}. ${c.endroit}\n\nVersion ${c.version} · ${new Date(c.date).toLocaleDateString('fr-CA')}\n\n**Avant**\n\n${quote(c.avant)}\n\n**Après**\n\n${quote(c.apres)}\n`;
    });
    md += `\n<!-- donnees-correcteur\n${JSON.stringify({ formation: FORMATION, depot: DEPOT, version: v, exporte: now.toISOString(), corrections: data.corrections }, null, 1)}\n-->\n`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }));
    a.download = `corrections-${DEPOT}-${v}-${jour}.md`;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // ---------- entrée dans les Réglages ----------
  function addSettings() {
    const adv = document.querySelector('.set-adv > .set-body');
    const host = adv || (document.getElementById('opt-look') || {}).closest?.('div');
    if (!host || host.querySelector('.corr-set')) return;
    const f = document.createElement('fieldset');
    f.className = 'mode-set corr-set';
    f.innerHTML = `<legend>Corriger les textes (formateur)</legend>
      <p>Touchez un texte pour le modifier. Les corrections restent dans ce navigateur. Exportez-les ensuite en un fichier à transmettre : il indique la formation et la version.</p>
      <div class="corr-btns"><button type="button" class="corr-toggle" data-c="on"></button><button type="button" data-c="list">Voir les corrections</button><button type="button" data-c="export">Exporter</button><span class="corr-count"></span></div>`;
    f.addEventListener('click', act);
    if (adv) host.insertBefore(f, host.firstChild); else host.appendChild(f);
    refresh();
  }
  const init = () => { addSettings(); if (on) setOn(true); else refresh(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.correcteur = { on: () => setOn(true), off: () => setOn(false), exporter, data: () => data };
})();
