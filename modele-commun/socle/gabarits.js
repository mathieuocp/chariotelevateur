// Gabarits communs. Un gabarit reçoit l'écran (contenu) et l'application (ctx) ; il rend une fonction de sortie, ou rien.
import { ICONES, calque } from './dessins.js';
import { ech, txt } from './texte.js';
import { pratique } from './pratique.js';

const image = (e, ctx) => `<div class="image"><img src="${ctx.image(e.image)}" alt="${ech(e.description)}" width="1200" height="900" decoding="async">${calque(e, ctx.points)}</div>`;
const source = (e, ctx) => (e.source ? `<button class="lien" data-source="${[e.source, ...(e.aussi || [])].join(' ')}">${ctx.ui.source}</button>` : '');
const suite = (e, ctx, cachee) => `<div class="pied">${source(e, ctx)}<button class="principal" data-suite${cachee ? ' hidden' : ''}>${txt(ctx.bouton(e))}</button></div>`;

// Accueil : la raison, les objectifs, un bouton principal ; puis tous les modules, numérotés, par partie
function accueil(e, ctx) {
  const ui = ctx.ui, termine = ctx.termine(), reprise = ctx.reprise(), commence = ctx.modules.some((m) => ctx.fait(m.id)), parties = Object.entries(ctx.formation.parties);
  const carte = (id, titre, image, { n = '', etat = '' } = {}) => `<li><a href="#${id}" data-module="${id}"><img src="${ctx.image(image)}" alt="" width="1200" height="900" loading="lazy" decoding="async"><span>${n ? `<b class="numero">${n}</b>` : ''}${txt(titre)}</span>${etat ? `<i role="img" class="${etat}" aria-label="${etat === 'fait' ? ui.termine : ui.aRevoir}">${etat === 'fait' ? ICONES.oui : ICONES.refaire}</i>` : ''}</a></li>`;
  const etat = (id) => (!ctx.fait(id) ? '' : ctx.aRevoir().some((g) => g.module === id) ? 'refaire' : 'fait');
  ctx.zone.innerHTML = `<section class="tete">${image({ image: e.image, description: e.description }, ctx)}<div class="texte"><header><h1 tabindex="-1">${txt(ctx.formation.titre)}</h1><p class="sous-titre">${txt(ctx.formation.sousTitre)}</p></header>
      <p>${txt(e.texte)}</p>
      <p class="rappel">${txt(e.rappel)}</p>
      <div class="objectifs"><p>${txt(e.objectifsTitre)}</p><ul>${e.objectifs.map((o) => `<li>${txt(o)}</li>`).join('')}</ul></div>
      <div class="pied"><button class="principal" data-suite>${termine ? ui.bilan : reprise ? ui.reprendre : ui.commencer}</button>${termine ? `<button class="second" data-debut>${ui.recommence}</button>` : `<p class="duree">${txt(e.duree)}</p>`}</div></div></section>
    <nav class="menu" aria-label="${ui.modules}">${parties.map(([p, t]) => `<h2>${txt(t.titre)}<small>${txt(t.duree)}</small></h2><ol>${ctx.modules.filter((m) => m.partie === p).map((m) => carte(m.id, m.titre, m.carte, { n: ctx.modules.indexOf(m) + 1, etat: etat(m.id) })).join('')}</ol>`).join('')}
      <h2>${txt(ui.pratiqueLibre)}</h2><ul>${carte('libre', ctx.formation.libre.titre, ctx.formation.libre.image)}</ul>
      ${commence && !termine ? `<button class="second" data-bilan>${txt(ui.bilan)}</button>` : ''}
      </nav>
    <footer>${ctx.formation.logos.map((l) => `<img src="images/${l.fichier.split('/').at(-1)}" alt="${ech(l.nom)}" loading="lazy">`).join('')}<button class="lien" data-references>${txt(ctx.formation.references.titre)}</button></footer>`;
  const b = ctx.zone.querySelector('[data-bilan]');
  if (b) b.onclick = () => ctx.ouvrir('bilan');
  ctx.zone.querySelector('[data-suite]').onclick = () => (termine ? ctx.ouvrir('bilan') : ctx.commencer());
  const debut = ctx.zone.querySelector('[data-debut]');
  if (debut) debut.onclick = ctx.recommencer;
  for (const a of ctx.zone.querySelectorAll('[data-module]')) a.onclick = (ev) => { ev.preventDefault(); ctx.ouvrir(a.dataset.module, 0); };
  ctx.texteLu(e.narration);
}

function fiche(e, ctx) {
  const numero = e.reperes.some((r) => r.point);
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    <ol class="reperes${numero ? '' : ' points'}">${e.reperes.map((r, i) => `<li><span class="rond" aria-hidden="true">${numero ? i + 1 : ''}</span><span>${txt(r.texte)}</span></li>`).join('')}</ol>
    <p class="raison">${txt(e.raison)}</p>${suite(e, ctx)}</div>`;
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  ctx.dire(e.narration);
}

// Vue 3D dans le cadre de l'image, dès que la machine est prête : on la tourne du doigt, à la souris ou au clavier
function vue3D(ctx, description, ouvrir) {
  const cadre = ctx.zone.querySelector('.image'), canvas = ctx.canvas, ui = ctx.ui;
  let ouvert = true, x = null, y = 0, machine = null;
  // le texte et l'image s'affichent d'abord ; la vue 3D vient à l'image suivante
  new Promise((f) => { requestAnimationFrame(() => setTimeout(f)); }).then(ctx.machine).then((m) => {
    if (!ouvert) return;
    machine = m;
    canvas.setAttribute('aria-label', description);
    canvas.classList.add('tourne');
    cadre.append(canvas);
    ouvrir(m);
    cadre.insertAdjacentHTML('beforeend', `<div class="tourneurs"><button class="rondbouton" data-g aria-label="${ui.tournerGauche}">${ICONES.tournerGauche}</button><button class="rondbouton" data-d aria-label="${ui.tournerDroite}">${ICONES.tournerDroite}</button></div>`);
    cadre.querySelector('[data-g]').onclick = () => m.tourner(-20);
    cadre.querySelector('[data-d]').onclick = () => m.tourner(20);
    canvas.onpointerdown = (ev) => { x = ev.clientX; y = ev.clientY; canvas.setPointerCapture(ev.pointerId); };
    canvas.onpointermove = (ev) => { if (x === null) return; m.tourner((x - ev.clientX) * 0.5, (ev.clientY - y) * 0.3); x = ev.clientX; y = ev.clientY; };
    canvas.onpointerup = canvas.onpointercancel = () => { x = null; };
  }).catch(() => { /* sans 3D, l'image et les phrases restent */ });
  return {
    machine: () => machine,
    fermer() {
      ouvert = false;
      canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointercancel = null;
      canvas.classList.remove('tourne');
      machine?.arreter();
    },
  };
}

// Choix à toucher, un à la fois ; une coche marque ce qui a été vu. Sert aux pièces et à l'équilibre.
const choixVus = (l, classe) => `<div class="situations ${classe}" role="group">${l.map((s, i) => `<button data-i="${i}" aria-pressed="false"><span>${txt(s.nom || s.texte)}</span><i aria-hidden="true">${ICONES.oui}</i></button>`).join('')}</div>`;
function surChoix(ctx, l, f) {
  const boutons = [...ctx.zone.querySelectorAll('.situations [data-i]')];
  for (const b of boutons) {
    b.onclick = () => {
      for (const o of boutons) { if (o !== b && o.getAttribute('aria-pressed') === 'true') o.classList.add('vu'); o.setAttribute('aria-pressed', o === b); }
      f(l[+b.dataset.i]);
      ctx.zone.querySelector('.retour').scrollIntoView({ block: 'nearest' });
    };
  }
}

function pieces(e, ctx) {
  let choisie = e.pieces[0];
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    ${choixVus(e.pieces, 'pieces')}<p class="retour bon" role="status">${txt(choisie.texte)}</p>${suite(e, ctx)}</div>`;
  ctx.zone.querySelector('[data-i]').setAttribute('aria-pressed', true);
  const retour = ctx.zone.querySelector('.retour'), vue = vue3D(ctx, e.description, (m) => m.piece(choisie.id));
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  surChoix(ctx, e.pieces, (p) => {
    choisie = p;
    retour.innerHTML = txt(p.texte);
    vue.machine()?.piece(p.id);
    ctx.dire([`${p.nom}.`, p.texte]);
  });
  ctx.dire(e.narration);
  return vue.fermer;
}

function demonstration(e, ctx) {
  // animations réduites : l'image finale de chaque plan, sans mouvement
  const ui = ctx.ui, fixe = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ctx.zone.innerHTML = `<div class="image film"><video playsinline muted preload="auto" poster="${ctx.image(`film-${e.film}`)}" aria-label="${ech(e.description)}"></video>
    <button class="rondbouton" data-pause aria-label="${ui.pause}">${ICONES.pause}</button></div>
    <div class="texte"><h1 tabindex="-1" class="titre-film">${txt(e.titre)}</h1><p class="legende" aria-live="polite"></p>
    <div class="pied"><button class="second" data-revoir hidden>${ui.revoir}</button><button class="principal" data-suite>${txt(ctx.bouton(e))}</button></div></div>`;
  const $ = (s) => ctx.zone.querySelector(s);
  const video = $('video'), legende = $('.legende'), bPause = $('[data-pause]'), revoir = $('[data-revoir]');
  let fini = false, enPause = false, boucle = 0, i = -1, phrase = null, ouvert = true, adresse = null, garde = 0;
  video.src = ctx.film(e.film);
  // certains hébergements ne servent pas les vidéos par morceaux (exigé par Safari) : on charge alors le fichier entier
  video.onerror = () => {
    video.onerror = null;
    fetch(ctx.film(e.film)).then((r) => r.blob()).then((b) => {
      if (!ouvert) return;
      video.src = adresse = URL.createObjectURL(b);
      video.currentTime = e.segments[Math.max(0, i)].de;
      if (!enPause && !fixe) video.play().catch(() => {});
    }).catch(() => {});
  };

  const segment = (n) => {
    i = n;
    const s = e.segments[n];
    legende.innerHTML = txt(s.texte);
    legende.classList.toggle('risque', !!s.risque);
    let dite = false;
    phrase = { finie: () => dite };
    ctx.dire(s.texte).then((ok) => { dite = true; if (ok && ouvert) suivre(); });
    if (fixe) video.currentTime = s.a - 0.08; else if (Math.abs(video.currentTime - s.de) > 0.3) video.currentTime = s.de;
    garde = performance.now();
    if (!enPause && !fixe) video.play().catch(() => {});
  };
  // le film attend la fin de la phrase avant de passer au segment suivant
  const suivre = () => {
    if (!ouvert || enPause || fini) return;
    const s = e.segments[i];
    // vidéo impossible à lire : les légendes continuent, au rythme prévu
    const bloquee = video.readyState < 2 && performance.now() - garde > (s.a - s.de) * 1000 + 4000;
    if (fixe && performance.now() - garde < Math.max(3000, (s.a - s.de) * 1000)) return;
    if (!s || !fixe && video.currentTime < s.a - 0.04 && !video.ended && !bloquee) return;
    if (!phrase.finie()) { video.pause(); return; }
    if (i + 1 < e.segments.length) segment(i + 1);
    else { fini = true; video.pause(); revoir.hidden = false; bPause.hidden = true; }
  };
  const tic = () => { suivre(); boucle = requestAnimationFrame(tic); };
  const dessin = () => {
    bPause.innerHTML = enPause ? ICONES.lecture : ICONES.pause;
    bPause.setAttribute('aria-label', enPause ? ui.lecture : ui.pause);
  };
  const lancer = () => { fini = enPause = false; revoir.hidden = true; bPause.hidden = false; dessin(); video.currentTime = 0; segment(0); };
  bPause.onclick = () => {
    enPause = !enPause;
    dessin();
    if (enPause) { video.pause(); ctx.voix.suspendre(); } else { ctx.voix.reprendre(); if (!fixe) video.play().catch(() => {}); }
  };
  revoir.onclick = lancer;
  $('[data-suite]').onclick = ctx.suivant;
  lancer();
  tic();
  return () => { ouvert = false; cancelAnimationFrame(boucle); video.pause(); video.onerror = null; video.removeAttribute('src'); video.load(); if (adresse) URL.revokeObjectURL(adresse); };
}

function question(e, ctx) {
  // une phrase par ligne : la situation, puis la question
  const lignes = e.titre.split(/(?<=\.) /);
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${lignes.map((l) => `<span class="ligne">${txt(l)}</span>`).join(' ')}</h1>
    <div class="choix" role="group">${e.choix.map((c, i) => `<button data-i="${i}">${e.lettres?.[i] ? `<span class="rond" aria-hidden="true">${e.lettres[i]}</span>` : ''}<span>${txt(c.texte)}</span><i aria-hidden="true"></i></button>`).join('')}</div>
    <p class="retour" role="status"></p>${suite(e, ctx, true)}</div>`;
  const boutons = [...ctx.zone.querySelectorAll('.choix button')], retour = ctx.zone.querySelector('.retour');
  const bSuite = ctx.zone.querySelector('[data-suite]');
  bSuite.onclick = ctx.suivant;
  for (const b of boutons) {
    b.onclick = () => {
      const c = e.choix[+b.dataset.i];
      // une seule réponse : après une erreur, la bonne se montre aussitôt ; le bilan dira quoi relire
      ctx.noterReponse(!!c.bon);
      b.classList.add(c.bon ? 'bon' : 'autre');
      b.querySelector('i').innerHTML = c.bon ? ICONES.oui : ICONES.non;
      retour.innerHTML = txt(c.retour);
      retour.className = `retour ${c.bon ? 'bon' : 'autre'}`;
      b.parentElement.classList.add('trouve');
      for (const x of boutons) x.disabled = true;
      b.after(retour);
      const bonne = e.choix.findIndex((x) => x.bon);
      if (!c.bon) { boutons[bonne].classList.add('bon'); boutons[bonne].querySelector('i').innerHTML = ICONES.oui; }
      bSuite.hidden = false;
      ctx.dire(c.retour);
      // la bonne réponse reste visible, avec l'explication
      (c.bon ? bSuite.parentElement : bonne > +b.dataset.i ? boutons[bonne] : retour).scrollIntoView({ block: 'nearest' });
    };
  }
  ctx.dire(e.narration);
}

// Équilibre : une situation à la fois ; la scène 3D montre où va le centre de gravité
function equilibre(e, ctx) {
  const fixe = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let choisie = null;
  ctx.zone.innerHTML = `${image(e, ctx)}<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    ${choixVus(e.situations, '')}<p class="retour${e.legende ? ' bon' : ''}" role="status">${txt(e.legende || '')}</p>${suite(e, ctx)}</div>`;
  const retour = ctx.zone.querySelector('.retour'), vue = vue3D(ctx, e.description, (m) => m.equilibre((choisie || e.situations[0]).id));
  ctx.zone.querySelector('[data-suite]').onclick = ctx.suivant;
  surChoix(ctx, e.situations, (s) => {
    choisie = s;
    vue.machine()?.situation(s.id, fixe);
    retour.innerHTML = txt(s.retour);
    retour.className = `retour ${s.risque ? 'risque' : 'bon'}`;
    ctx.dire(s.retour);
  });
  ctx.dire(e.narration);
  return vue.fermer;
}

// Bilan unique, à la fin : ce qui est à revoir, ce qui a été pratiqué, ce qui n'est pas encore fait. Aucune note.
function bilan(e, ctx) {
  const ui = ctx.ui, l = ctx.aRevoir(), faits = ctx.modules.filter((m) => ctx.fait(m.id) && !l.some((g) => g.module === m.id)), reste = ctx.modules.filter((m) => !ctx.fait(m.id));
  const vignette = (id) => `<img src="${ctx.image(ctx.modules.find((m) => m.id === id).carte)}" alt="" width="1200" height="900" decoding="async">`;
  const bloc = (titre, html, classe) => (html ? `<h2>${txt(titre)}</h2><ul class="gestes ${classe}">${html}</ul>` : '');
  ctx.zone.innerHTML = `<div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1>
    ${l.length || !faits.length ? bloc(e.aRevoir, l.map((g, i) => `<li>${vignette(g.module)}<span>${txt(g.texte.replace(/\.$/, ''))}</span><button class="second" data-i="${i}" aria-label="${ui[g.relire ? 'relire' : 'refaire']} : ${ech(g.texte)}">${ui[g.relire ? 'relire' : 'refaire']}</button></li>`).join(''), 'revoir') : `<p>${txt(e.reussi)}</p>`}
    ${bloc(e.pratique, faits.map((m) => `<li>${vignette(m.id)}<span>${txt(m.titre)}</span><i role="img" aria-label="${ui.termine}">${ICONES.oui}</i></li>`).join(''), 'faits')}
    ${bloc(e.reste, reste.map((m) => `<li>${vignette(m.id)}<span>${txt(m.titre)}</span><button class="second" data-m="${m.id}" aria-label="${ui.ouvrir} : ${ech(m.titre)}">${ui.ouvrir}</button></li>`).join(''), 'reste')}
    <p class="rappel">${txt(e.rappel)}</p><div class="pied">${source(e, ctx)}${reste.length ? '' : `<button class="second" data-libre>${txt(ctx.formation.libre.titre)}</button>`}<button class="principal" data-suite>${reste.length ? ui.continuer : ui.accueil}</button></div></div>`;
  ctx.zone.querySelector('[data-libre]')?.addEventListener('click', () => ctx.ouvrir('libre'));
  for (const b of ctx.zone.querySelectorAll('[data-i]')) b.onclick = () => { const g = l[+b.dataset.i]; if (g.relire) ctx.relire(g.module); else ctx.refaire(g.module); };
  for (const b of ctx.zone.querySelectorAll('[data-m]')) b.onclick = () => ctx.ouvrir(b.dataset.m);
  ctx.zone.querySelector('[data-suite]').onclick = () => (reste.length ? ctx.ouvrir(reste[0].id, 0) : ctx.accueil());
  ctx.dire(e.narration);
}

export const GABARITS = { accueil, pieces, fiche, demonstration, question, equilibre, pratique, bilan };
