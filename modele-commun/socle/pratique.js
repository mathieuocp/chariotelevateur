// Gabarit « À votre tour » : une seule pratique. L'aide paraît si la personne hésite, se trompe ou la demande. Il ne connaît pas la machine : les commandes, leurs dessins et leurs
// noms viennent de la formation ; la scène et les étapes viennent de machine/pratique.js.
import { ICONES, TOURNER_APPAREIL } from './dessins.js';
import { ech, txt } from './texte.js';

export function pratique(e, ctx) {
  const ui = ctx.ui, id = ctx.module?.id || 'libre', tactile = matchMedia('(pointer: coarse)').matches;
  let machine = null, ouvert = true, etat = 'attente', gestes = [], dites = new Set(), etape = null, action = null, guide = false, retour = 0;
  ctx.zone.innerHTML = `<h1 tabindex="-1" class="cache">${txt(e.titre)}</h1><div class="scene"></div>
    <div class="consigne" role="status" hidden></div><button class="rondbouton" data-pause aria-label="${ui.pause}" hidden>${ICONES.pause}</button><button class="rondbouton aide" data-aide aria-label="${ui.aide}" hidden>${ICONES.aide}</button>
    <div class="commandes"></div><div class="carte" hidden></div>
    <div class="tourner">${TOURNER_APPAREIL}<p>${txt(ui.tournerAppareil)}</p><p class="verrou">${txt(ui.verrou)}</p>
      <div class="reponses"><button class="second" data-avant>${ui.retour}</button>${e.libre ? '' : `<button class="second" data-passer>${ui.passer}</button>`}</div></div>`;
  const $ = (s) => ctx.zone.querySelector(s);
  const consigne = $('.consigne'), carte = $('.carte'), bPause = $('[data-pause]'), bAide = $('[data-aide]'), zoneCmd = $('.commandes');
  const portrait = matchMedia('(orientation: portrait) and (max-width: 700px)');

  // l'écran reste vertical (rotation verrouillée) : on peut toujours revenir ou passer à la suite
  $('[data-avant]').onclick = ctx.precedent;
  if (!e.libre) $('[data-passer]').onclick = ctx.apresPratique;
  const montrer = (html) => { carte.innerHTML = html; carte.hidden = !html; };
  const boutons = (l) => {
    for (const [cle, f] of l) $(`.carte [data-${cle}]`).onclick = f;
    $('.carte .principal')?.focus({ preventScroll: true });
  };
  const direConsigne = (t) => { consigne.innerHTML = txt(t); consigne.hidden = !t; };
  const ajuster = () => {
    if (!machine || etat !== 'conduite') return;
    if (!portrait.matches && !document.hidden) { machine.reprendre(); ctx.voix.reprendre(); } else { machine.pause(); ctx.voix.suspendre(); }
  };
  const sansAide = e.libre || !!e.bonEtat, libelleSon = () => txt(ctx.son() ? ui.couperSon : ui.mettreSon);
  const fermerPause = () => { montrer(''); etat = 'conduite'; ajuster(); };
  const pause = () => {
    if (etat !== 'conduite') return;
    etat = 'pause';
    machine.pause();
    ctx.voix.suspendre();
    montrer(`<h2>${ui.pause}</h2><button class="principal" data-c>${ui.continuer}</button><button class="second" data-r>${ui.recommencer}</button>
      ${sansAide ? '' : `<button class="second" data-a>${txt(ui.avecAide)}</button>`}<button class="second" data-son aria-pressed="${ctx.son()}">${libelleSon()}</button><button class="second" data-q>${ui.quitter}</button>`);
    boutons([['c', fermerPause], ['r', () => lancer(false)], ...(sansAide ? [] : [['a', () => lancer(true)]]), ['q', ctx.accueil],
      ['son', () => { ctx.basculerSon(); const b = $('.carte [data-son]'); b.setAttribute('aria-pressed', ctx.son()); b.innerHTML = libelleSon(); }]]);
  };

  // ---------------------------------------------------------------- Commandes : seulement celles de la pratique
  const noms = ctx.commandes, dessins = ctx.pictos;
  function poserCommandes(liste) {
    zoneCmd.classList.toggle('beaucoup', liste.filter((c) => dessins[c]).length > 3);
    const picto = (c) => `<button data-c="${c}" aria-label="${ech(noms[c].nom)}" title="${ech(noms[c].nom)}"${noms[c].type === 'appui' ? ' aria-pressed="false"' : ''}>${dessins[c]}<span>${noms[c].court || noms[c].nom}</span>${tactile ? '' : `<kbd>${noms[c].touches[0]}</kbd>`}</button>`;
    const actions = liste.filter((c) => dessins[c]), conduite = Object.keys(noms).filter((c) => liste.includes(c) && !dessins[c]);
    if (tactile) conduite.reverse();   // pédales : le frein à gauche, l'accélérateur à droite
    const rangee = actions.length ? `<div class="actions" data-n="${actions.length}">${actions.map(picto).join('')}</div>` : '';
    if (tactile) {
      zoneCmd.innerHTML = `${conduite.includes('tourner') ? `<div class="volant" data-c="tourner" role="slider" aria-label="${ech(noms.tourner.nom)}" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">${ctx.volant}</div>` : ''}
        <div class="droite">${rangee}<div class="pedales">${conduite.filter((c) => c !== 'tourner').map((c) => `<div class="pedale${c === 'avancer' ? ' grande' : ''}" data-c="${c}">${noms[c].nom}</div>`).join('')}</div></div>`;
    } else {
      const touche = (c, t) => `<button data-c="${c}" tabindex="-1" aria-label="${ech(noms[c === 'gauche' || c === 'droite' ? 'tourner' : c].nom)} ${t}"><kbd>${t}</kbd></button>`;
      zoneCmd.innerHTML = `<div class="touches">${rangee}${conduite.map((c) => `<div data-g="${c}">${c === 'tourner' ? touche('gauche', '←') + touche('droite', '→') : touche(c, noms[c].touches[0])}<span>${noms[c].nom}</span></div>`).join('')}</div>`;
    }
    for (const b of zoneCmd.querySelectorAll('[data-c]')) {
      const c = b.dataset.c;
      if (c === 'tourner') { volant(b); continue; }
      if (noms[c]?.type === 'appui') { b.onclick = () => machine?.commandes.appuyer(c); continue; }
      const mettre = (x) => { b.classList.toggle('on', x); if (machine) machine.commandes.tenus[c] = x; };
      b.onpointerdown = (ev) => { b.setPointerCapture(ev.pointerId); if (etat === 'conduite') mettre(true); };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => mettre(false);
    }
    // la consigne se place sous la rangée des commandes, quelle que soit sa hauteur
    hauteur.disconnect();
    const r = zoneCmd.querySelector('.actions');
    if (r) hauteur.observe(r);
    machine.surEtat = etats;
    etats();
  }
  const hauteur = new ResizeObserver(([r]) => ctx.zone.style.setProperty('--rangee', `${r.target.offsetHeight}px`));
  function etats() {
    const a = machine.actives();
    const caches = machine.caches();
    for (const b of zoneCmd.querySelectorAll('[aria-pressed]')) b.setAttribute('aria-pressed', !!a[b.dataset.c]);
    for (const b of zoneCmd.querySelectorAll('.actions [data-c]')) b.hidden = caches.includes(b.dataset.c);
  }
  // volant : le doigt tourne autour du centre ; relâché, le volant revient au centre
  function volant(v) {
    const dessin = v.querySelector('svg');
    let angle = 0, prec = null;
    const lire = (ev) => { const r = v.getBoundingClientRect(); return Math.atan2(ev.clientY - r.top - r.height / 2, ev.clientX - r.left - r.width / 2); };
    const appliquer = () => {
      dessin.style.transform = `rotate(${angle}rad)`;
      v.setAttribute('aria-valuenow', Math.round(angle / 2.4 * 100));
      if (machine) machine.commandes.volant = prec === null ? null : -angle / 2.4;
    };
    v.onpointerdown = (ev) => { v.setPointerCapture(ev.pointerId); prec = lire(ev); appliquer(); };
    v.onpointermove = (ev) => {
      if (prec === null) return;
      const a = lire(ev);
      angle = Math.max(-2.4, Math.min(2.4, angle + Math.atan2(Math.sin(a - prec), Math.cos(a - prec))));
      prec = a;
      appliquer();
    };
    v.onpointerup = v.onpointercancel = () => { prec = null; angle = 0; appliquer(); };
  }

  // ---------------------------------------------------------------- Déroulement
  // aideToutDeSuite : après un accident, ou à la demande, chaque étape se montre
  let toujours = false;
  function lancer(aideToutDeSuite) {
    montrer('');
    $('.tourner').hidden = false;
    toujours = aideToutDeSuite && !e.libre;
    etat = 'conduite';
    gestes = [];
    dites = new Set();
    etape = action = null;
    corrige = false;
    clearTimeout(retour);
    bPause.hidden = zoneCmd.hidden = false;
    bAide.hidden = !!(e.libre || e.bonEtat);
    ctx.voix.couper();
    direConsigne(e.but || '');
    if (e.bonEtat) { machine.demarrer(id); inspecter(); } else {
      poserCommandes(machine.liste(id));
      machine.demarrer(id, { surEtape, surAction, surHesite: aider, surErreur, surFin: fini });
      etats();
      if (e.libre) ctx.dire([e.narration, tactile ? ctx.phraseVolant : '']);
      else if (!toujours) ctx.dire([`${ui.pratiquer}.`, e.but, tactile && machine.liste(id).includes('tourner') ? ctx.phraseVolant : '']);
    }
    ajuster();
  }
  const eteindre = () => { for (const b of zoneCmd.querySelectorAll('.encours')) b.classList.remove('encours'); };
  function surEtape(nouvelle, commande, annonce) {
    etats();
    [etape, action, guide] = [nouvelle, commande, false];
    // un geste à corriger reste affiché ses quatre secondes ; l'aide montre ensuite la nouvelle étape
    if (corrige && !annonce) return;
    clearTimeout(retour);
    corrige = false;
    eteindre();
    // la personne vient d'arriver quelque part : l'étape se dit ; sinon, le bon geste est fait et le but revient
    if (toujours || annonce) aider(); else direConsigne(e.but);
  }
  // la commande du moment change pendant l'aide : le cadre jaune la suit
  function surAction(commande) {
    action = commande;
    if (!guide) return;
    eteindre();
    eclairer();
  }
  const eclairer = (a = action) => { for (const b of zoneCmd.querySelectorAll(`[data-g="${a}"], [data-c="${a}"]`)) b.classList.add('encours'); };
  function aider() {
    if (etat !== 'conduite' || guide || e.libre || !etape) return;
    guide = true;
    clearTimeout(retour);
    machine.aider();
    eclairer();
    const t = e.etapes.find((x) => x.id === etape).texte;
    direConsigne(t);
    // la voix nomme la touche, une fois par commande
    const commande = !tactile && !dites.has(action) ? noms[action].clavier : '';
    dites.add(action);
    ctx.ensuite([t, commande]);
  }
  // erreur ou renseignement en cours de route : il s'affiche et se dit, puis l'étape en cours se montre
  let corrige = false;
  function surErreur(g, commande) {
    const t = e.gestes[g] || e.messages?.[g];
    if (etat !== 'conduite' || !t) return;
    machine.aider();
    direConsigne(t);
    ctx.ensuite(t);
    clearTimeout(retour);
    // la commande encadrée est celle qui corrige, jamais celle de l'étape
    guide = false;
    corrige = !!e.gestes[g];
    eteindre();
    if (commande) eclairer(commande);
    retour = setTimeout(() => { corrige = false; if (!ouvert || etat !== 'conduite') return; guide = false; eteindre(); if (e.libre) direConsigne(e.but || ''); else aider(); }, 4000);
  }

  // Inspection : la caméra va d'un point à l'autre ; deux réponses possibles
  function inspecter(i = 0) {
    machine.point(i);
    const p = e.etapes[i];
    direConsigne(p.texte);
    // la réponse du participant fait passer au point suivant : la voix suit
    ctx.dire(i ? p.texte : [`${ui.pratiquer}.`, e.but, p.texte]);
    zoneCmd.innerHTML = `<div class="reponses"><button class="second" data-bon>${txt(e.bonEtat)}</button><button class="second" data-defaut>${txt(e.aSignaler)}</button></div>`;
    const repondre = (signaler) => {
      if (etat !== 'conduite') return;
      if (!machine.juste(signaler)) {
        const c = e.corrections[p.id];
        if (!gestes.includes(p.id)) gestes.push(p.id);
        direConsigne(c);
        ctx.dire(c);
        return;
      }
      if (i + 1 < e.etapes.length) inspecter(i + 1); else fini({ cause: 'arrivee', gestes });
    };
    zoneCmd.querySelector('[data-bon]').onclick = () => repondre(false);
    zoneCmd.querySelector('[data-defaut]').onclick = () => repondre(true);
  }

  // Activité terminée : le bouton principal mène toujours à la suite. Les gestes à améliorer attendent dans le bilan.
  // Seul un accident propose d'abord de reprendre, avec l'aide.
  function fini(r) {
    if (!ouvert) return;
    etat = 'fin';
    $('.tourner').hidden = true;   // la carte de fin se lit aussi téléphone debout
    machine.pause();
    bPause.hidden = bAide.hidden = zoneCmd.hidden = true;
    direConsigne('');
    eteindre();
    clearTimeout(retour);
    if (e.libre) {   // conduite libre : seul un accident l'arrête
      const t = ctx.formation.accidents[r.cause];
      montrer(`<h2>${txt(t)}</h2><button class="principal" data-r>${ui.recommencer}</button><button class="second" data-q>${ui.quitter}</button>`);
      boutons([['r', () => lancer(false)], ['q', ctx.accueil]]);
      ctx.ensuite(t);
      return;
    }
    ctx.noter(id, r.gestes);
    const l = r.gestes.map((g) => e.gestes[g]).filter(Boolean), accident = ctx.formation.accidents[r.cause], suite = ctx.ensuiteTitre();
    const titre = l.length > 1 ? ui.ameliorer : l[0] || e.reussi;
    montrer(`${accident && l.length ? `<p class="cause">${txt(accident)}</p>` : l.length === 1 ? `<p class="cause">${txt(ui.ameliorer)}</p>` : ''}<h2>${txt(titre)}</h2>
      ${l.length > 1 ? `<ul class="liste">${l.map((t) => `<li>${txt(t)}</li>`).join('')}</ul>` : ''}
      ${accident ? `<button class="principal" data-r>${txt(ui.avecAide)}</button><button class="second" data-c>${ctx.finBouton()}</button>` : `<button class="principal" data-c>${ctx.finBouton()}</button><button class="second" data-r>${ui.refaire}</button>`}
      ${suite ? `<p class="suite">${ui.ensuite} ${txt(suite)}</p>` : ''}`);
    // une pédale ou une touche encore tenue ne doit pas fermer la carte : elle répond après une seconde
    const des = performance.now() + 900, sur = (f) => () => { if (performance.now() > des) f(); };
    boutons([['r', sur(() => lancer(!!accident))], ['c', sur(ctx.apresPratique)]]);
    ctx.ensuite([accident && l.length ? accident : '', ...(l.length ? l : [e.reussi])]);
  }

  // Appareil sans 3D : la vidéo du geste remplace la pratique
  const secours = () => {
    if (!ouvert) return;
    if (e.libre) { ctx.accueil(); return; }
    const s = e.secours;
    etat = 'secours';
    try { machine?.arreter(); } catch { /* contexte perdu */ }
    document.body.dataset.gabarit = 'demonstration';
    ctx.zone.innerHTML = `<div class="image film"><video playsinline muted controls src="${ctx.film(id)}#t=${s.de},${s.a}"></video></div>
      <div class="texte"><h1 tabindex="-1">${txt(e.titre)}</h1><p>${txt(ui.secours)}</p><div class="pied"><button class="principal" data-suite>${ui.continuer}</button></div></div>`;
    ctx.zone.querySelector('[data-suite]').onclick = ctx.apresPratique;
    ctx.noter(id, []);   // le geste a été regardé : le module est parcouru
    ctx.zone.querySelector('video').play().catch(() => {});
    ctx.dire(ui.secours);
  };

  bPause.onclick = pause;
  bAide.onclick = aider;
  const clavier = (ev) => {
    if (ev.repeat && etat === 'fin') ev.preventDefault();   // touche tenue à la fin de l'essai
    if (ev.key === 'Escape') { if (etat === 'conduite') pause(); else if (etat === 'pause') fermerPause(); }
    if (e.bonEtat && etat === 'conduite' && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) machine.tourner(ev.key === 'ArrowLeft' ? -6 : 6);
  };
  addEventListener('keydown', clavier);
  portrait.addEventListener('change', ajuster);
  document.addEventListener('visibilitychange', ajuster);
  ctx.zone.oncontextmenu = (ev) => ev.preventDefault();

  montrer(`<p>${ui.preparation}</p>`);
  const canvas = ctx.canvas;
  canvas.setAttribute('aria-label', e.titre);
  $('.scene').append(canvas);
  canvas.addEventListener('webglcontextlost', secours);
  // glisser le doigt ou la souris : regarder autour du point inspecté
  let x0 = null;
  canvas.onpointerdown = (ev) => { if (e.bonEtat) { x0 = ev.clientX; canvas.setPointerCapture(ev.pointerId); } };
  canvas.onpointermove = (ev) => { if (x0 !== null) { machine.tourner((x0 - ev.clientX) * 0.3); x0 = ev.clientX; } };
  canvas.onpointerup = canvas.onpointercancel = () => { x0 = null; };
  ctx.machine().then((m) => { if (!ouvert) return; machine = m; lancer(false); }).catch((err) => { console.warn(err); secours(); });

  return () => {
    ouvert = false;
    hauteur.disconnect();
    clearTimeout(retour);
    canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointercancel = null;
    canvas.removeEventListener('webglcontextlost', secours);
    removeEventListener('keydown', clavier);
    portrait.removeEventListener('change', ajuster);
    document.removeEventListener('visibilitychange', ajuster);
    ctx.zone.oncontextmenu = null;
    machine?.arreter();
  };
}
