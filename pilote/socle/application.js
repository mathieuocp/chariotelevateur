// Application commune : navigation, narration, réglages. Le contenu vient de la formation (outils/batir.mjs).
import { Narration } from './narration.js';
import { GABARITS } from './gabarits.js';
import { ICONES } from './dessins.js';

const D = window.FORMATION;   // { formation, ui, modules, sources, points, voix }
const ui = D.ui, module = D.modules[0];
const $ = (s) => document.querySelector(s);

// Mémoire locale : seulement sur l'appareil, sans compte ; la formation marche aussi sans elle.
const CLE = `sae.${module.id}`;
const memoire = (() => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } })();
const garder = (o) => { Object.assign(memoire, o); try { localStorage.setItem(CLE, JSON.stringify(memoire)); } catch { /* stockage refusé */ } };

const TAILLES = [100, 115, 130, 150, 175, 200];
const reglages = { look: 'nuit', taille: 100, son: true, ...memoire.reglages };
const appliquer = () => {
  const h = document.documentElement;
  h.dataset.look = reglages.look;
  h.style.setProperty('--taille', reglages.taille / 100);
  garder({ reglages });
};
appliquer();

const voix = new Narration({ dossier: `voix/${D.formation.langue}/`, langue: D.formation.langue, cles: D.voix, active: reglages.son });
const zone = $('#ecran'), barre = $('#barre'), lecture = $('#lecture'), dialogue = $('#dialogue');
let index = 0, sortie = null, dernierTexte = '';

// Quatre étapes affichées : fiche, démonstration, questions, pratique (le bilan termine la pratique)
const ETAPES = { fiche: 1, demonstration: 2, question: 3, pratique: 4, bilan: 4 };

let pratique = null;
const chargerPratique = () => (pratique ||= new Promise((oui, non) => {
  const s = document.createElement('script');
  s.src = 'pratique.js';
  s.onload = () => (window.Pratique ? oui(window.Pratique) : non(new Error('pratique')));
  s.onerror = () => { pratique = null; non(new Error('pratique.js')); };
  document.head.append(s);
}));

const ctx = {
  zone, ui, voix, points: D.points, chargerPratique, resultat: null, machine: null,
  image: (id) => `images/${id}.webp`,
  film: (f) => `images/${f}`,
  dire(texte) {
    dernierTexte = texte;
    lecture.querySelector('p').textContent = texte;
    if (!texte) lecture.hidden = true;
    return voix.dire(texte);
  },
  suivant: () => aller(Math.min(index + 1, module.ecrans.length - 1)),
  precedent: () => aller(Math.max(0, index - 1)),
  aller: (i) => aller(i),
};

function aller(i, focus = true) {
  sortie?.();
  sortie = null;
  voix.couper();
  if (dialogue.open) dialogue.close();
  index = i;
  const e = module.ecrans[i];
  zone.className = 'ecran';
  document.body.dataset.gabarit = e.gabarit;
  document.body.dataset.ecran = i;
  zone.scrollTop = 0;
  scrollTo(0, 0);
  sortie = GABARITS[e.gabarit](e, ctx) || null;
  const n = ETAPES[e.gabarit];
  barre.querySelector('.etapes').setAttribute('aria-label', ui.etape.replace('{n}', n).replace('{t}', 4));
  barre.querySelectorAll('.etapes i').forEach((p, k) => p.classList.toggle('on', k < n));
  barre.querySelector('[data-retour]').style.visibility = i ? 'visible' : 'hidden';
  document.title = `${e.titre} – ${D.formation.titre}`;
  if (focus) zone.querySelector('h1')?.focus({ preventScroll: true });
  garder({ ecran: e.gabarit === 'bilan' ? 0 : i });
  // le film, puis le simulateur, se chargent pendant que le participant lit
  if (e.gabarit !== 'fiche') chargerPratique().catch(() => {});
}

barre.innerHTML = `<button data-retour aria-label="${ui.retour}">${ICONES.retour}</button>
  <div class="etapes" role="img">${'<i></i>'.repeat(4)}</div>
  <div class="outils"><button data-lire aria-label="${ui.lire}" aria-expanded="false">${ICONES.lire}</button><button data-son aria-label="${ui.son}"></button><button data-reglages aria-label="${ui.reglages}">${ICONES.reglages}</button></div>`;
const bSon = barre.querySelector('[data-son]');
const dessinSon = () => { bSon.innerHTML = reglages.son ? ICONES.son : ICONES.muet; bSon.setAttribute('aria-pressed', reglages.son); };
dessinSon();
let premier = true;
bSon.onclick = () => {
  // premier toucher avant toute narration : la voix commence (le navigateur l'avait retenue)
  if (reglages.son && premier && index === 0 && !voix.fin) { premier = false; voix.dire(dernierTexte); return; }
  premier = false;
  reglages.son = voix.active = !reglages.son;
  if (!reglages.son) voix.couper(); else if (index === 0 || module.ecrans[index].gabarit === 'question') voix.dire(dernierTexte);
  dessinSon();
  appliquer();
};
barre.querySelector('[data-retour]').onclick = ctx.precedent;
const bLire = barre.querySelector('[data-lire]');
const lire = (oui) => { lecture.hidden = !oui; bLire.setAttribute('aria-expanded', oui); };
bLire.onclick = () => lire(lecture.hidden);
lecture.querySelector('button').innerHTML = ICONES.fermer;
lecture.querySelector('button').setAttribute('aria-label', ui.fermer);
lecture.querySelector('button').onclick = () => { lire(false); bLire.focus(); };

function ouvrirDialogue(html) {
  dialogue.innerHTML = `<button class="fermer" aria-label="${ui.fermer}">${ICONES.fermer}</button>${html}`;
  dialogue.querySelector('.fermer').onclick = () => dialogue.close();
  if (!dialogue.open) dialogue.showModal();
}
dialogue.addEventListener('click', (e) => { if (e.target === dialogue) dialogue.close(); });
const nouvelOnglet = 'target="_blank" rel="noopener"';
zone.addEventListener('click', (e) => {
  const b = e.target.closest('[data-source]');
  if (!b) return;
  const s = D.sources[b.dataset.source];
  ouvrirDialogue(`<h2>${ui.source}</h2><p><a href="${s.adresse}" ${nouvelOnglet}>${s.titre}</a></p>`);
});
barre.querySelector('[data-reglages]').onclick = () => {
  if (document.body.dataset.gabarit === 'pratique') document.querySelector('.ecran > [data-pause]:not([hidden])')?.click();
  const f = D.formation;
  ouvrirDialogue(`<h2>${ui.reglages}</h2><h3>${ui.apparence}</h3><div class="options">${['nuit', 'classique', 'claire'].map((l) => `<button data-look="${l}" aria-pressed="${reglages.look === l}">${ui[l]}</button>`).join('')}</div>
    <h3>${ui.taille}</h3><div class="options"><button data-t="-1" aria-label="${ui.plusPetit}">A−</button><output>${reglages.taille} %</output><button data-t="1" aria-label="${ui.plusGrand}">A+</button></div>
    <p class="credit">${f.credit} <a href="${f.licence.adresse}" ${nouvelOnglet}>${f.licence.texte}</a>. Version ${f.version}.</p>`);
  dialogue.querySelectorAll('[data-look]').forEach((b) => {
    b.onclick = () => { reglages.look = b.dataset.look; appliquer(); dialogue.querySelectorAll('[data-look]').forEach((x) => x.setAttribute('aria-pressed', x === b)); };
  });
  dialogue.querySelectorAll('[data-t]').forEach((b) => {
    b.onclick = () => {
      const k = TAILLES.indexOf(reglages.taille) + +b.dataset.t;
      reglages.taille = TAILLES[Math.max(0, Math.min(TAILLES.length - 1, k))];
      appliquer();
      dialogue.querySelector('output').textContent = `${reglages.taille} %`;
    };
  });
};

window.Socle = { aller, ctx, module, etat: () => ({ index, resultat: ctx.resultat }) };   // essais automatiques
const debut = Number.isInteger(memoire.ecran) && module.ecrans[memoire.ecran] ? memoire.ecran : 0;
aller(debut, false);
addEventListener('load', () => {
  const textes = module.ecrans.flatMap((e) => [e.narration, ...(e.segments || []).map((s) => s.texte)]).filter(Boolean);
  setTimeout(() => voix.prechauffer(textes), 1500);
});
