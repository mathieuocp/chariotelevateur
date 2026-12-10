// Apparence Nuit : régénère la partie automatique de app/theme-nuit.css à partir de app/style.css.
// Chaque règle de style.css qui pose un fond clair, un texte foncé ou un filet clair reçoit sa copie
// « body.theme-nuit … » aux couleurs foncées (même teinte, luminosité inversée ; gris et papier → bleu nuit).
// Les retouches faites à la main restent dans la seconde partie du fichier (après le marqueur de fin).
// Usage : node tools/theme-nuit.js (Playwright et Chromium ; relancer après un gros changement de style.css).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const FILE = path.join(root, 'app/theme-nuit.css');
const START = '/* ===== Partie automatique (node tools/theme-nuit.js) : ne pas modifier à la main ===== */';
const END = '/* ===== Fin de la partie automatique ===== */';

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent('<style id="s"></style>');
  const rules = await p.evaluate((txt) => {
    const el = document.getElementById('s'); el.textContent = txt;
    const sheet = el.sheet;
    const out = [];
    const walk = (list, conds) => {
      for (const r of list) {
        if (r instanceof CSSStyleRule) {
          const decl = [];
          for (let i = 0; i < r.style.length; i++) { const k = r.style[i]; decl.push([k, r.style.getPropertyValue(k), r.style.getPropertyPriority(k)]); }
          out.push({ sel: r.selectorText, conds, decl });
        } else if (r.cssRules) {
          const c = r instanceof CSSMediaRule ? '@media ' + r.conditionText : r instanceof CSSSupportsRule ? '@supports ' + r.conditionText
            : r.constructor.name === 'CSSContainerRule' ? '@container ' + r.containerName + ' ' + r.containerQuery : null;
          if (c) walk(r.cssRules, [...conds, c]);
        }
      }
    };
    walk(sheet.cssRules, []);
    return out;
  }, fs.readFileSync(path.join(root, 'app/style.css'), 'utf8'));
  await b.close();

  // ---- couleurs ----
  const parse = (s) => {
    let m = s.match(/^#([0-9a-f]{3,8})$/i);
    if (m) { let h = m[1]; if (h.length <= 4) h = [...h].map((c) => c + c).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; }
    m = s.match(/^rgba?\(([^)]+)\)$/i);
    if (m) { const v = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; }
    if (s === 'white') return [255, 255, 255, 1];
    return null;
  };
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = ([r, g, bl]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(bl);
  const hsl = ([r, g, bl]) => {
    r /= 255; g /= 255; bl /= 255; const mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, s = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - bl) / d) % 6 : mx === g ? (bl - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return [h, s * 100, l * 100, d];
  };
  const fmt = (h, s, l, a) => { const c = `hsl(${Math.round(h)} ${Math.round(s)}% ${Math.round(l * 10) / 10}%`; return a < 1 ? `${c} / ${+a.toFixed(3)})` : c + ')'; };
  // fond clair → fond foncé ; gris, blanc et papier (peu de couleur) → bleu nuit des cartes
  const darkBg = (c, extra = 0) => {
    const [h, s, l, d] = hsl(c);
    const neutral = d < 0.07;
    return fmt(neutral ? 214 : h, neutral ? 22 : Math.min(s, 38), 14 + (100 - l) * 0.45 + extra, c[3]);
  };
  const lightInk = (c) => { const [h, s, l, d] = hsl(c); const neutral = d < 0.07; return fmt(neutral ? 210 : h, neutral ? 18 : Math.min(s, 60), Math.max(80, 92 - l * 0.35), c[3]); };
  const TOK = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|\bwhite\b/gi;
  // couleurs SAE écrites en texte (var) : la marine et le bleu SAE deviennent clairs sur le fond foncé
  const VARS = { '--sae-marine': '#1e516d', '--ink': '#1e516d', '--sae-bleu': '#2b7399' };
  const mapValue = (v, kind) => (kind === 'ink' ? v.replace(/var\((--[a-z-]+)(?:,[^)]*)?\)/g, (t, n) => VARS[n] || t) : v).replace(TOK, (t) => {
    const c = parse(t.toLowerCase()); if (!c) return t;
    const L = lum(c);
    // « clair » = blanc, gris clair, papier ou pastel ; les couleurs vives (jaune de risque, bleu clair SAE) restent
    const pale = L > 0.5 && (hsl(c)[3] < 0.07 || hsl(c)[2] >= 78);
    if (kind !== 'ink' && !pale) return t;
    if (kind === 'bg') return c[3] > 0.5 && L > 0.5 ? darkBg(c) : t;
    if (kind === 'line') return c[3] > 0.3 && L > 0.5 ? darkBg(c, 12) : t;
    if (kind === 'ink') return c[3] > 0.5 && L < 0.2 ? lightInk(c) : t;
    return t;
  });
  const KIND = (k) => /^background(-color|-image)?$/.test(k) ? 'bg'
    : /^(color|-webkit-text-fill-color|text-decoration-color|caret-color)$/.test(k) ? 'ink'
    : /^(border(-(top|right|bottom|left|block|inline)(-(start|end))?)?-color|outline-color|box-shadow|column-rule-color)$/.test(k) ? 'line' : null;

  // ---- sélecteurs ----
  // surfaces d'illustration (dessins faits pour le fond papier) : copiées telles quelles de Classique
  // poste de conduite (déjà foncé) : inchangé ; les bandes de la page Prévention (#demo-…) suivent la page
  const HUD = /#hud\b(?![^,]*#demo-)|#hud-|#ctrl-card|#map-panel|#touch\b|#cab-tip|#approach|#tour\b|#xp-label|\.pup-/;
  const IMG = /\.(th-fig|th-svg|th-mini|gold-pic|ic-svg|xt-pic|ds-pic|nf-logos|logo-css-wrap)\b/;
  const split = (s) => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; };
  const night = (sel) => {
    if (/theme-(dark|clair|nuit)|^:root|^html\b|::-webkit-scrollbar|^body$/.test(sel)) return null;
    // :where() : même spécificité que la règle d'origine, l'ordre des règles est recopié tel quel
    if (/^body(?=[.:#\[\s>~+]|$)/.test(sel)) return sel.replace(/^body/, 'body:where(.theme-nuit)');
    return ':where(body.theme-nuit) ' + sel;
  };

  // une règle inchangée n'est recopiée que si elle suit une règle modifiée qui vise une même classe ou un même id
  // (sinon la copie modifiée, chargée après style.css, l'emporterait à tort)
  const keys = (sel) => new Set((sel.match(/[.#][\w-]+/g) || []).filter((k) => !/^\.(theme-|phone-ui|mobile|touch|demo|in-play|with-nav|nav-open|compact|big-ui|ui-x)/.test(k)));
  const LATER = new Set(); const seen = new Set();
  for (const r of rules) {
    const ks = keys(r.sel);
    const hasColor = r.decl.some(([k]) => KIND(k));
    if (!hasColor) continue;
    if ([...ks].some((k) => seen.has(k))) LATER.add(r);
    const willChange = r.decl.some(([k, v]) => KIND(k) && mapValue(v, KIND(k)) !== v);
    if (willChange) ks.forEach((k) => seen.add(k));
  }
  const blocks = [];
  for (const r of rules) {
    const decl = [];
    // la règle pose-t-elle un fond coloré (moyen ou vif) qui reste tel quel ? alors son texte reste aussi
    const keptBg = r.decl.some(([k, v]) => KIND(k) === 'bg' && (v.match(TOK) || []).some((t) => { const c = parse(t.toLowerCase()); return c && c[3] > 0.5 && lum(c) <= 0.5 && lum(c) > 0.04; }));
    // toute règle qui touche aux couleurs est recopiée (même inchangée) pour garder l'ordre de la cascade ;
    // les illustrations (IMG) gardent leurs couleurs d'origine
    let changed = false;
    for (const [k, v, imp] of r.decl) {
      const kind = KIND(k); if (!kind) continue;
      const nv = (kind === 'ink' && keptBg) || IMG.test(r.sel) || HUD.test(r.sel) ? v : mapValue(v, kind);
      if (nv !== v) changed = true;
      decl.push(`${k}: ${nv}${imp ? ' !important' : ''}`);
    }
    if (!decl.length) continue;
    if (!changed && !LATER.has(r)) continue;
    const sels = split(r.sel).map(night).filter(Boolean);
    if (!sels.length) continue;
    let txt = `${sels.join(',\n')} { ${decl.join('; ')}; }`;
    for (const c of [...r.conds].reverse()) txt = `${c} {\n${txt}\n}`;
    blocks.push(txt);
  }
  const css = fs.readFileSync(FILE, 'utf8');
  const a = css.indexOf(START), z = css.indexOf(END);
  const gen = `${START}\n${blocks.join('\n')}\n${END}`;
  const next = a >= 0 && z > a ? css.slice(0, a) + gen + css.slice(z + END.length) : css + '\n' + gen + '\n';
  fs.writeFileSync(FILE, next);
  console.log(`${blocks.length} règles Nuit générées dans app/theme-nuit.css`);
})();
