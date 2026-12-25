// Application commune : adresse, navigation, mémoire, narration, réglages. Le contenu vient de la formation (outils/batir.mjs).
import { Narration } from './narration.js';
import { GABARITS } from './gabarits.js';
import { ICONES } from './dessins.js';
import { txt } from './texte.js';
import { correcteur } from './correcteur.js';

const D = window.FORMATION;   // { formation, textes, ui, modules, sources, points, voix, commandes, pictos, volant }
const ui = D.ui, F = { ...D.formation, ...D.textes }, MODULES = D.modules;
const $ = (s) => document.querySelector(s);

// Mémoire locale : seulement sur l'appareil, sans compte ; la formation marche aussi sans elle.
const CLE = `sae.${F.id}`;
const memoire = (() => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } })();
const garder = (o) => { Object.assign(memoire, o); try { localStorage.setItem(CLE, JSON.stringify(memoire)); } catch { /* stockage refusé */ } };
memoire.gestes ||= {};     // { module: [gestes à améliorer] } : une clé par pratique terminée
memoire.reponses ||= {};   // { 'module écran': vrai si la première réponse était la bonne }

const TAILLES = [100, 115, 130, 150, 175, 200];
const reglages = { look: 'nuit', taille: 100, son: true, classe: false, ...memoire.reglages };
const appliquer = () => {
  const h = document.documentElement;
  h.dataset.look = reglages.look;
  h.dataset.mode = reglages.classe ? 'classe' : 'seul';
  h.toggleAttribute('data-grand', reglages.taille > 115);
  h.style.setProperty('--taille', reglages.taille / 100);
  garder({ reglages });
};
appliquer();

const voix = new Narration({ dossier: `voix/${F.langue}/`, langue: F.langue, cles: D.voix, active: reglages.son });
const zone = $('#ecran'), barre = $('#barre'), lecture = $('#lecture'), dialogue = $('#dialogue');
const canvas = document.createElement('canvas');
canvas.setAttribute('role', 'img');
let lieu = null, sortie = null, dernierTexte = [], retourBilan = false, relecture = false;

// ---------------------------------------------------------------- Écrans
const ACCUEIL = { gabarit: 'accueil', titre: F.titre, ...F.accueil }, BILAN = { gabarit: 'bilan', ...F.bilan };
const LIBRE = { gabarit: 'pratique', libre: true, etapes: [], gestes: {}, ...F.libre };
const moduleDe = (id) => MODULES.find((m) => m.id === id);
const ecranDe = ({ id, i }) => (id === 'accueil' ? ACCUEIL : id === 'bilan' ? BILAN : id === 'libre' ? LIBRE : moduleDe(id).ecrans[i]);
const PHASES = { pieces: 1, fiche: 1, equilibre: 2, question: 3, demonstration: 4, pratique: 5 };

let machine = null;
const chargerMachine = () => (machine ||= new Promise((oui, non) => {
  // le téléchargement commence tout de suite ; la préparation, qui occupe l'appareil, attend que la voix soit partie
  const l = Object.assign(document.createElement('link'), { rel: 'preload', as: 'script', href: 'pratique.js' });
  document.head.append(l);
  const s = document.createElement('script');
  s.src = 'pratique.js';
  s.onload = () => { try { const m = window.Pratique.ouvrir(canvas); m.son = reglages.son; oui(m); } catch (e) { non(e); } };
  s.onerror = () => { machine = null; non(new Error('pratique.js')); };
  voix.partie().then(() => document.head.append(s));
}));

const texteLu = (t) => {
  dernierTexte = [t].flat().filter(Boolean);
  lecture.querySelector('p').innerHTML = dernierTexte.map(txt).join(' ');
  if (!dernierTexte.length) montrerTexte(false);
};
const ctx = {
  zone, ui, voix, canvas, formation: F, modules: MODULES, points: D.points, commandes: D.commandes, pictos: D.pictos, volant: D.volant, phraseVolant: D.textes.volant,
  module: null, machine: chargerMachine, texteLu,
  image: (id) => `images/${id}.webp`,
  film: (id) => `images/${id}.mp4`,
  dire(t) { texteLu(t); return voix.dire(dernierTexte); },
  ensuite(t) { texteLu(t); voix.ensuite(dernierTexte); },
  // le bouton principal annonce ce qui suit
  bouton() {
    if (dernierModule()) return ui.bilan;
    const s = ctx.module?.ecrans[lieu.i + 1], g = s?.gabarit;
    return g === 'demonstration' ? ui.demonstration : g === 'pratique' ? ui.pratiquer : ui.continuer;
  },
  // tout est terminé et la personne revient : les modules se suivent ; sinon, la suite est le prochain module à faire
  ouvrir: (id, i = 0) => { retourBilan = false; relecture = ctx.termine(); aller({ id, i }); },
  relire: (id) => { retourBilan = true; aller({ id, i: 0 }); },
  accueil: () => { retourBilan = false; aller({ id: 'accueil', i: 0 }); },
  suivant: () => {
    const m = ctx.module, s = voisin(1);
    // un module de savoirs est terminé quand son dernier écran est vu ; un geste, quand sa pratique est faite
    if (m && lieu.i === m.ecrans.length - 1 && !m.ecrans[lieu.i].gestes) ctx.noter(m.id, []);
    if (retourBilan && m && lieu.i === m.ecrans.length - 1) { ctx.apresPratique(); return; }
    if (s) aller(s);
  },
  // ce qui vient après la pratique : le titre du module suivant
  ensuiteTitre: () => (retourBilan ? '' : moduleSuivant(MODULES.indexOf(ctx.module))?.titre || ''),
  finBouton: () => (retourBilan || !moduleSuivant(MODULES.indexOf(ctx.module)) ? ui.bilan : ui.continuer),
  precedent: () => {
    const s = voisin(-1);
    // module relu ou refait depuis le bilan : avant son premier écran, il y a le bilan
    if (retourBilan && s?.id !== lieu.id) { retourBilan = false; aller({ id: 'bilan', i: 0 }); } else if (s) aller(s);
  },
  apresPratique: () => { if (retourBilan) { retourBilan = false; aller({ id: 'bilan', i: 0 }); } else ctx.suivant(); },
  refaire: (id) => { retourBilan = true; aller({ id, i: moduleDe(id).ecrans.findIndex((e) => e.gabarit === 'pratique') }); },
  fait: (id) => Array.isArray(memoire.gestes[id]),
  noter(id, gestes) {
    // module relu ou refait depuis le bilan : ses questions ne sont plus à revoir
    const reponses = Object.fromEntries(Object.entries(memoire.reponses).filter(([k, bonne]) => {
      const [m, i] = k.split(' ');
      return !(retourBilan && ctx.fait(id) && !bonne && (moduleDe(m)?.ecrans[i]?.module || m) === id);
    }));
    garder({ gestes: { ...memoire.gestes, [id]: gestes }, reponses });
  },
  noterReponse: (bonne) => garder({ reponses: { ...memoire.reponses, [`${lieu.id} ${lieu.i}`]: bonne } }),
  // les gestes des pratiques, puis les fiches à relire après une réponse à revoir ; un module paraît une seule fois à relire
  aRevoir() {
    const l = MODULES.flatMap((m) => (memoire.gestes[m.id] || []).map((g) => ({ module: m.id, texte: m.ecrans.at(-1).gestes?.[g] })).filter((g) => g.texte));
    for (const m of MODULES) m.ecrans.forEach((e, i) => {
      const module = e.module || m.id;
      if (memoire.reponses[`${m.id} ${i}`] === false && !l.some((g) => g.module === module)) l.push({ module, relire: true, texte: e.geste || moduleDe(module).titre });
    });
    return l;
  },
  termine: () => MODULES.every((m) => ctx.fait(m.id)),
  recommencer: () => { retourBilan = false; relecture = true; aller({ id: MODULES[0].id, i: 0 }); },
  reprise: () => (memoire.lieu && memoire.lieu.id !== 'bilan' && lisible(memoire.lieu) ? memoire.lieu : null),
  commencer: () => aller(ctx.reprise() || { id: MODULES[0].id, i: 0 }),
};
const lisible = (l) => !!l && ['accueil', 'bilan', 'libre'].includes(l.id) || !!moduleDe(l.id)?.ecrans[l.i];
const moduleSuivant = (k) => MODULES.slice(k + 1).find((m) => relecture || reglages.classe || !ctx.fait(m.id));
const dernierModule = () => !!ctx.module && lieu.i === ctx.module.ecrans.length - 1 && !ctx.module.ecrans[lieu.i].etapes && (retourBilan || !moduleSuivant(MODULES.indexOf(ctx.module)));
function voisin(sens) {
  const { id, i } = lieu;
  if (id === 'accueil') return sens > 0 ? { id: MODULES[0].id, i: 0 } : null;
  if (id === 'libre') return { id: 'accueil', i: 0 };
  const k = id === 'bilan' ? MODULES.length : MODULES.findIndex((m) => m.id === id);
  if (MODULES[k]?.ecrans[i + sens]) return { id, i: i + sens };
  const m = sens > 0 && ctx.module ? moduleSuivant(k) : MODULES[k + sens];
  if (m) return { id: m.id, i: sens > 0 ? 0 : m.ecrans.length - 1 };
  return sens > 0 && id !== 'bilan' ? { id: 'bilan', i: 0 } : { id: 'accueil', i: 0 };
}

function aller(l, { historique = true, focus = true } = {}) {
  sortie?.();
  sortie = null;
  voix.couper();
  if (dialogue.open) dialogue.close();
  lieu = l;
  const e = ecranDe(l), k = MODULES.findIndex((m) => m.id === l.id);
  ctx.module = MODULES[k] || null;
  zone.className = 'ecran';
  document.body.dataset.gabarit = e.gabarit;
  if (e.gabarit === 'pratique') montrerTexte(false);   // le texte ouvert couvrirait les commandes
  if (historique) { try { history.pushState({ retourBilan }, '', l.id === 'accueil' ? '#' : `#${l.id}${l.i ? `-${l.i + 1}` : ''}`); } catch { /* adresse figée par l'hébergement */ } }
  zone.scrollTop = 0;
  scrollTo(0, 0);
  // avancement : les étapes du module ; l'étape en cours se remplit écran par écran
  const etapes = barre.querySelector('.etapes');
  etapes.hidden = !ctx.module;
  if (ctx.module) {
    const phases = [...new Set(ctx.module.ecrans.map((x) => PHASES[x.gabarit]))], phase = PHASES[e.gabarit], rang = phases.indexOf(phase), meme = ctx.module.ecrans.map((x, n) => [PHASES[x.gabarit], n]).filter(([p]) => p === phase);
    const part = (meme.findIndex(([, n]) => n === l.i) + 1) / meme.length;
    etapes.setAttribute('aria-label', ui.etape.replace('{m}', k + 1).replace('{n}', MODULES.length).replace('{e}', rang + 1).replace('{t}', phases.length));
    etapes.innerHTML = '<i></i>'.repeat(phases.length);
    etapes.querySelectorAll('i').forEach((p, n) => p.style.setProperty('--part', n < rang ? 1 : n === rang ? part : 0));
  }
  barre.querySelector('[data-accueil]').hidden = barre.querySelector('[data-retour]').hidden = l.id === 'accueil';
  sortie = GABARITS[e.gabarit](e, ctx) || null;
  // où l'on est : le module, puis l'écran
  if (ctx.module) {
    const fil = `<b>${k + 1}</b> ${txt(ctx.module.court)}<span>${l.i + 1} / ${ctx.module.ecrans.length}</span>`;
    etapes.insertAdjacentHTML('afterbegin', `<p class="fil" aria-hidden="true">${fil}</p>`);
    zone.querySelector('.texte')?.insertAdjacentHTML('afterbegin', `<p class="fil" aria-hidden="true">${fil}</p>`);
  }
  document.title = l.id === 'accueil' ? F.titre : `${e.titre} – ${F.titre}`;
  if (focus) zone.querySelector('h1')?.focus({ preventScroll: true });
  if (ctx.module || l.id === 'bilan') garder({ lieu: l });
  // le simulateur se charge pendant que le participant lit
  if (ctx.module) setTimeout(() => chargerMachine().catch(() => {}), 400);
}

// ---------------------------------------------------------------- Barre
barre.innerHTML = `<div class="gauche"><button data-accueil aria-label="${ui.accueil}">${ICONES.accueil}</button><button data-retour aria-label="${ui.retour}">${ICONES.retour}</button></div>
  <div class="etapes" role="img"></div>
  <div class="outils"><button data-lire aria-label="${ui.lire}" aria-expanded="false">${ICONES.lire}</button><button data-son aria-label="${ui.son}"></button><button data-reglages aria-label="${ui.reglages}">${ICONES.reglages}</button></div>`;
const bSon = barre.querySelector('[data-son]');
const dessinSon = () => { bSon.innerHTML = reglages.son ? ICONES.son : ICONES.muet; bSon.setAttribute('aria-pressed', reglages.son); };
const mettreSon = (oui) => {
  reglages.son = voix.active = oui;
  if (!oui) voix.couper();
  if (machine) machine.then((m) => { m.son = oui; }).catch(() => {});
  dessinSon();
  appliquer();
};
dessinSon();
ctx.son = () => reglages.son;
ctx.basculerSon = () => mettreSon(!reglages.son);
bSon.onclick = () => {
  mettreSon(!reglages.son);
  if (reglages.son && !['demonstration', 'pratique'].includes(document.body.dataset.gabarit)) voix.dire(dernierTexte);
};
barre.querySelector('[data-accueil]').onclick = ctx.accueil;
barre.querySelector('[data-retour]').onclick = () => ctx.precedent();
const bLire = barre.querySelector('[data-lire]');
function montrerTexte(oui) { lecture.hidden = !oui; document.body.classList.toggle('lecture-ouverte', oui); bLire.setAttribute('aria-expanded', oui); }
// la page garde sous elle la hauteur exacte du texte ouvert
new ResizeObserver(() => document.documentElement.style.setProperty('--lecture', `${lecture.offsetHeight}px`)).observe(lecture);
bLire.onclick = () => montrerTexte(lecture.hidden);
lecture.querySelector('button').innerHTML = ICONES.fermer;
lecture.querySelector('button').setAttribute('aria-label', ui.fermer);
lecture.querySelector('button').onclick = () => { montrerTexte(false); bLire.focus(); };

// ---------------------------------------------------------------- Dialogues : source, réglages
let filmArrete = null;
function ouvrirDialogue(html) {
  // la démonstration attend pendant qu'un dialogue est ouvert
  if (!dialogue.open && document.body.dataset.gabarit === 'demonstration') { const v = zone.querySelector('video'); filmArrete = v && !v.ended && zone.querySelector(`.film [data-pause][aria-label="${ui.pause}"]:not([hidden])`); filmArrete?.click(); }
  dialogue.innerHTML = `<button class="fermer" aria-label="${ui.fermer}">${ICONES.fermer}</button>${html}`;
  dialogue.querySelector('.fermer').onclick = () => dialogue.close();
  if (!dialogue.open) dialogue.showModal();
}
dialogue.addEventListener('close', () => { const b = filmArrete; filmArrete = null; if (b?.isConnected && b.getAttribute('aria-label') === ui.lecture) b.click(); });
dialogue.addEventListener('click', (e) => { if (e.target === dialogue) dialogue.close(); });
const nouvelOnglet = 'target="_blank" rel="noopener"';
zone.addEventListener('click', (e) => {
  if (e.target.closest('[data-references]')) { ouvrirReferences(); return; }
  const b = e.target.closest('[data-source]');
  if (!b) return;
  ouvrirDialogue(`<h2>${ui.source}</h2>${b.dataset.source.split(' ').map((k) => D.sources[k]).map((s) => `<p>${s.adresse ? `<a href="${s.adresse}" ${nouvelOnglet}>${txt(s.titre)}</a>` : txt(s.titre)}</p>`).join('')}`);
});
// Sources et licence : la page de service de l'ouvrage
const mention = () => `<p class="credit">${txt(F.credit)} <a href="${F.licence.adresse}" ${nouvelOnglet}>${txt(F.licence.texte)}</a>. Version ${F.version}.</p>`;
function ouvrirReferences() {
  const vues = new Set([...MODULES.flatMap((m) => m.ecrans), ACCUEIL, BILAN].flatMap((e) => [e.source, ...(e.aussi || [])])), l = Object.entries(D.sources).filter(([k]) => vues.has(k)).map(([, s]) => s);
  // un document paraît une seule fois, avec ses pages ou ses articles dans l'ordre
  const documents = {};
  for (const s of l) {
    const [, nom, ou] = /^(.*?), ((?:pages?|articles?) .*)$/.exec(s.titre) || [0, s.titre, ''];
    (documents[nom] ||= []).push({ ou, adresse: s.adresse });
  }
  const lien = (t, adresse) => (adresse ? `<a href="${adresse}" ${nouvelOnglet}>${txt(t)}</a>` : txt(t));
  ouvrirDialogue(`<h2>${txt(F.references.titre)}</h2><ul class="references">${Object.keys(documents).sort((a, b) => a.localeCompare(b, 'fr')).map((nom) => `<li>${lien(nom, documents[nom][0].adresse)}<small>${documents[nom].map((s) => s.ou).filter(Boolean).sort((a, b) => a.localeCompare(b, 'fr', { numeric: true })).map(txt).join('<br>')}</small></li>`).join('')}</ul>${mention()}`);
}
const corrige = correcteur({
  ui, formation: F, ouvrirDialogue, fermerDialogue: () => dialogue.close(),
  donnees: { formation: D.textes, ...Object.fromEntries(MODULES.map((m) => [m.id, m])) },
  lire: () => memoire.corrections || [], garder: (corrections) => garder({ corrections }),
  endroit: () => (ctx.module ? `${ctx.module.titre}, écran ${lieu.i + 1}` : ecranDe(lieu).titre),
});
const bascule = (cle, oui, aide) => `<div class="bascule"><button data-${cle} role="switch" aria-checked="${oui}"><i aria-hidden="true"></i><span>${ui[cle === 'classe' ? 'modeClasse' : 'corriger']}</span></button><p>${txt(aide)}</p></div>`;
barre.querySelector('[data-reglages]').onclick = () => {
  if (document.body.dataset.gabarit === 'pratique') zone.querySelector(':scope > [data-pause]:not([hidden])')?.click();
  ouvrirDialogue(`<h2>${ui.reglages}</h2><h3>${ui.apparence}</h3><div class="options">${['nuit', 'classique', 'claire'].map((l) => `<button data-look="${l}" aria-pressed="${reglages.look === l}">${ui[l]}</button>`).join('')}</div>
    <h3>${ui.taille}</h3><div class="options"><button data-t="-1" aria-label="${ui.plusPetit}">A−</button><output>${reglages.taille} %</output><button data-t="1" aria-label="${ui.plusGrand}">A+</button></div>
    <details${reglages.classe || corrige.actif() ? ' open' : ''}><summary>${ui.formateur}</summary>${bascule('classe', reglages.classe, ui.modeClasseAide)}${bascule('corriger', corrige.actif(), ui.corrigerAide)}</details>
    ${mention()}`);
  const d = (s) => dialogue.querySelector(s);
  dialogue.querySelectorAll('[data-look]').forEach((b) => {
    b.onclick = () => { reglages.look = b.dataset.look; appliquer(); dialogue.querySelectorAll('[data-look]').forEach((x) => x.setAttribute('aria-pressed', x === b)); };
  });
  dialogue.querySelectorAll('[data-t]').forEach((b) => {
    b.onclick = () => {
      const k = TAILLES.indexOf(reglages.taille) + +b.dataset.t;
      reglages.taille = TAILLES[Math.max(0, Math.min(TAILLES.length - 1, k))];
      appliquer();
      d('output').textContent = `${reglages.taille} %`;
    };
  });
  // en classe, le formateur parle : la narration est coupée au départ ; il peut la remettre
  d('[data-classe]').onclick = () => { reglages.classe = !reglages.classe; d('[data-classe]').setAttribute('aria-checked', reglages.classe); mettreSon(!reglages.classe); };
  d('[data-corriger]').onclick = () => { corrige.activer(!corrige.actif()); dialogue.close(); };
};

// ---------------------------------------------------------------- Clavier et télécommande
addEventListener('keydown', (e) => {
  if (dialogue.open || e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input, textarea')) return;
  const g = document.body.dataset.gabarit, conduite = g === 'pratique', classe = reglages.classe;
  const pas = e.key === 'PageDown' || (classe && !conduite && ['ArrowRight', 'ArrowDown'].includes(e.key)) ? 1
    : e.key === 'PageUp' || (classe && !conduite && ['ArrowLeft', 'ArrowUp'].includes(e.key)) ? -1 : 0;
  if (pas) { e.preventDefault(); if (pas > 0) ctx.suivant(); else ctx.precedent(); return; }
  if (e.key === ' ' && g === 'demonstration' && (classe || !e.target.closest('button'))) {
    e.preventDefault();
    const revoir = zone.querySelector('[data-revoir]:not([hidden])');
    (revoir || zone.querySelector('[data-pause]'))?.click();
  }
});

// ---------------------------------------------------------------- Départ
// adresse : #module, #module-3, #libre, #bilan ; les adresses de l'ancienne formation mènent au contenu équivalent
function lireAdresse() {
  const h = decodeURIComponent(location.hash.slice(1)), m = /^(.*?)(?:-(\d+))?$/.exec(h);
  const l = { id: m[1], i: m[2] ? m[2] - 1 : 0 };
  if (h && lisible(l)) return l;
  const ancien = F.anciennes[h.split(/[/:=]/)[0]];
  return { id: ancien || 'accueil', i: 0 };
}
addEventListener('popstate', (e) => { retourBilan = !!e.state?.retourBilan; aller(lireAdresse(), { historique: false }); });
window.Socle = { aller: (id, i = 0) => aller({ id, i }), ctx, corrige, etat: () => ({ ...lieu, memoire }) };   // essais automatiques
retourBilan = !!history.state?.retourBilan;   // page rechargée
aller(lireAdresse(), { historique: false, focus: false });

addEventListener('load', () => {
  if ('serviceWorker' in navigator && /^http/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then((r) => {
      // les vidéos se gardent après le premier écran, sauf si l'appareil économise ses données
      if (!navigator.connection?.saveData) setTimeout(() => r.active?.postMessage('films'), 20000);
    }).catch(() => { /* hébergement sans mode hors ligne */ });
  }
  // la narration commence en moins d'une seconde : les phrases du module se chargent d'avance
  const textes = (m) => m.ecrans.flatMap((e) => [e.narration, ...(e.segments || e.etapes || []).map((s) => s.texte), ...(e.situations || []).map((s) => s.retour), ...(e.pieces || []).flatMap((s) => [`${s.nom}.`, s.texte])]).filter(Boolean);
  setTimeout(() => voix.prechauffer([textes(ctx.module || MODULES[0])]), 1500);
});
