// Narration de la formation, en français.
//   1. Voix préenregistrée (MP3 dans assets/voix/, voix neuronale fr-CA, vitesse 1,1) : générée par
//      GitHub Actions (tools/narration-texts.mjs + tools/gen-voices.py) à chaque changement de contenu.
//      La liste des enregistrements est dans assets/voix/index.js (window.VOIX : clé -> 1).
//   2. Sinon (texte nouveau pas encore enregistré, fichier introuvable) : voix de l'ordinateur.
// Une phrase à la fois ; si une nouvelle légende arrive pendant qu'on parle, elle attend la fin de la
// phrase en cours (seule la plus récente est gardée en attente).

import { clean, forVoice, voiceKey } from './voice-text.js';
import { alignVoice, charAt } from './voice-align.js';

export const VOICE_RATE = 1.1;
export const NARR_RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // vitesses offertes (1 = vitesse normale)
// Voix offertes : enregistrements (dossier, liste dans la page) ; « appareil » = voix de l'ordinateur seulement
export const VOICES = {
  femme: { dir: 'assets/voix/', list: 'VOIX', label: 'Femme' },
  homme: { dir: 'assets/voix/homme/', list: 'VOIX_HOMME', label: 'Homme' },
  neutre: { dir: 'assets/voix/neutre/', list: 'VOIX_NEUTRE', label: 'Neutre' },
  appareil: { dir: '', list: null, label: 'Voix de l\'ordinateur' },
};
const MALE = /antoine|jean|thierry|claude|paul|henri|guillaume|thomas|nicolas|daniel|r[ée]my|j[ée]r[ôo]me|fabrice|male\b|homme/i;
const FEMALE = /sylvie|am[ée]lie|caroline|julie|denise|hortense|[ée]lo[iï]se|vivienne|audrey|aur[ée]lie|marie|chantal|female|femme/i;

// Note d'une voix du navigateur : français du Québec, puis voix neuronale / en ligne, puis voix locale
function score(v, kind) {
  if (!/^fr/i.test(v.lang)) return -1;
  let s = 0;
  // voix de l'ordinateur du même genre que la voix choisie, si possible
  if (kind === 'homme' && MALE.test(v.name)) s += 40;
  if ((kind === 'femme' || kind === 'neutre') && FEMALE.test(v.name)) s += 40;
  if (/natural|neural|online/i.test(v.name)) s += 20;
  else if (/google/i.test(v.name)) s += 10;
  if (/fr[-_]CA/i.test(v.lang)) s += 5;
  if (v.localService) s += 1;
  return s;
}

export class Narrator {
  constructor() {
    this.synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
    this.enabled = true;
    this.voice = null;
    this.kind = 'femme';  // voix choisie (VOICES)
    this.current = null;
    this.pending = [];    // phrases en attente, dites dans l'ordre (aucune n'est perdue)
    this.list = [];       // texte de la page, lu partie après partie (précédente / suivante)
    this.idx = -1;        // partie en cours dans la liste
    this.rate = 1;        // vitesse choisie par l'utilisateur
    this.volume = 1;      // volume de la voix (0 à 1)
    this.paused = false;
    this.onchange = null; // appelé quand la voix commence, s'arrête, est mise en pause ou reprend
    this.audio = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.audio) this.audio.preload = 'auto';
    if (this.synth) {
      this.pickWeb = () => {
        const vs = this.synth.getVoices().filter((v) => score(v, this.kind) >= 0).sort((a, b) => score(b, this.kind) - score(a, this.kind));
        this.voice = vs[0] || null;
      };
      this.pickWeb();
      this.synth.addEventListener?.('voiceschanged', this.pickWeb);
    }
  }

  get recordings() { const v = VOICES[this.kind] || VOICES.femme; return (v.list && typeof window !== 'undefined' && window[v.list]) || {}; }
  get dir() { return (VOICES[this.kind] || VOICES.femme).dir; }

  // Choix de la voix (Outils) : femme, homme, neutre ou voix de l'ordinateur
  setVoice(kind) {
    this.kind = VOICES[kind] ? kind : 'femme';
    if (this.pickWeb) this.pickWeb();
  }
  get recordedCount() { return Object.keys(this.recordings).length; }
  hasRecording(t) { return !!this.recordings[voiceKey(t)]; }

  get available() { return !!this.audio || !!this.synth; }
  get speaking() { return !!(this.current || this.pending.length); }
  get hasPrev() { return this.idx > 0; }
  get hasNext() { return this.idx >= 0 && this.idx < this.list.length - 1; }

  clean(t) { return clean(t); }

  // Précharge les enregistrements des phrases à venir (le navigateur les met en cache)
  prepare(texts = []) {
    if (!this.enabled || typeof Audio === 'undefined') return;
    for (const t of texts) {
      const k = voiceKey(t);
      if (this.recordings[k]) { const a = new Audio(); a.preload = 'auto'; a.src = this.dir + k + '.mp3'; }
    }
  }

  // interrupt : coupe ce qui se dit (changement de scène) ; sinon la phrase attend la fin de la précédente
  say(text, interrupt = false) {
    if (!this.enabled) return;
    const t = clean(text);
    if (!t) return;
    if (interrupt) this.stop();
    if (this.current) {
      // file d'attente : la phrase est dite après les précédentes (au plus 4 ; la plus ancienne est retirée)
      if (this.pending[this.pending.length - 1] !== t) this.pending.push(t);
      if (this.pending.length > 4) this.pending.shift();
      return;
    }
    this.list = [t]; this.idx = 0;
    this.start(t);
  }

  // Lit plusieurs textes à la suite (intro de la page, puis son contenu) ; coupe ce qui se disait
  sayAll(texts) {
    if (!this.enabled) return;
    const list = texts.map((x) => clean(x)).filter(Boolean);
    if (!list.length) return;
    this.stop();
    this.list = list; this.idx = 0;
    this.start(list[0]);
  }

  // Partie précédente / suivante du texte de la page (même si la voix est en pause ou arrêtée)
  go(d) {
    const i = this.idx + d;
    if (i < 0 || i >= this.list.length) return false;
    const list = this.list;
    this.stop();
    this.list = list; this.idx = i;
    this.start(list[i]);
    return true;
  }

  // Relire depuis le début la dernière page lue
  replay() {
    if (!this.list.length) return false;
    const list = this.list;
    this.stop();
    this.list = list; this.idx = 0;
    this.start(list[0]);
    return true;
  }

  // Volume de la voix (enregistrements et voix de l'ordinateur)
  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.audio) this.audio.volume = this.volume;
    if (this.gain) this.gain.gain.value = this.volume;
  }

  // iPhone et iPad : le volume d'un élément audio ne se règle pas par la page (toujours 100 %).
  // Les enregistrements passent alors par un gain Web Audio, qui lui se règle.
  useGain(ctx) {
    if (this.gain || !this.audio || !ctx) return;
    try {
      const src = ctx.createMediaElementSource(this.audio);
      this.gain = ctx.createGain();
      this.gain.gain.value = this.volume;
      src.connect(this.gain);
      this.gain.connect(ctx.destination);
      this.gctx = ctx;
    } catch (e) { this.gain = null; }
  }

  // Vitesse de lecture (enregistrements et voix de l'ordinateur), appliquée aussi à la phrase en cours
  setRate(r) {
    this.rate = r;
    if (this.audio) this.audio.playbackRate = r;
  }

  changed() { if (this.onchange) this.onchange(); }

  // Avancement de la partie en cours (0 à 1) : temps de l'enregistrement, ou caractères déjà dits par la voix
  // de l'ordinateur ; sert à surligner ce que le narrateur nomme
  progress() {
    if (!this.current) return 0;
    if (this.webLen) return Math.min(1, (this.webPos || 0) / this.webLen);
    const a = this.audio;
    // enregistrement aligné sur son texte (pauses de la voix = ponctuation) : position exacte dans le texte
    // analyse faite seulement quand on en a besoin (surlignement de ce que le narrateur nomme)
    if (a && this.curUrl && !(this.aligns && this.curUrl in this.aligns)) this.alignRecording(this.curUrl, this.curText || '');
    const al = this.aligns && this.aligns[this.curUrl];
    if (a && al && al.marks) return Math.min(1, charAt(al.marks, a.currentTime) / al.len);
    return a && a.duration > 0 && isFinite(a.duration) ? a.currentTime / a.duration : 0;
  }

  // Analyse d'un enregistrement (une seule fois) : repères temps ↔ caractères, pour le surlignement
  alignRecording(url, txt) {
    this.aligns = this.aligns || {};
    if (url in this.aligns || typeof fetch === 'undefined' || typeof OfflineAudioContext === 'undefined') return;
    this.aligns[url] = null;
    fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('voix'))))
      .then((buf) => new OfflineAudioContext(1, 1, 22050).decodeAudioData(buf))
      .then((ab) => { this.aligns[url] = { marks: alignVoice(ab.getChannelData(0), ab.sampleRate, txt), len: txt.length || 1 }; })
      .catch(() => {});
  }

  start(t) {
    const token = {};
    this.current = token;
    this.paused = false;
    this.changed();
    const done = () => {
      if (this.current !== token) return;
      this.current = null;
      if (this.pending.length) { const n = this.pending.shift(); this.list = [n]; this.idx = 0; this.start(n); } else if (this.idx >= 0 && this.idx < this.list.length - 1) { this.idx++; this.start(this.list[this.idx]); } else this.changed();
    };
    const k = voiceKey(t);
    this.webLen = 0; this.curUrl = null;
    if (this.audio && this.recordings[k]) {
      const fallback = () => { if (this.current === token) this.speakWeb(t, done); };
      this.via = 'audio';
      this.audio.onended = done;
      this.audio.onerror = fallback;
      this.audio.src = this.dir + k + '.mp3';
      this.curUrl = this.audio.src;
      this.curText = forVoice(t);
      this.audio.playbackRate = this.rate;
      this.audio.defaultPlaybackRate = this.rate;
      this.audio.volume = this.volume;
      if (this.gctx && this.gctx.state === 'suspended') this.gctx.resume();
      this.audio.play().catch(fallback);
      return;
    }
    this.speakWeb(t, done);
  }

  // Voix de l'ordinateur : une phrase par énoncé (Chrome interrompt les énoncés de plus de ≈ 15 s,
  // ce qui coupait la lecture au milieu du texte d'une page)
  speakWeb(t, done) {
    if (!this.synth) { done(); return; }
    const token = this.current;
    // voix de l'ordinateur : l'enregistrement précédent ne doit pas reprendre en même temps (deux voix)
    this.via = 'web';
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); }
    const parts = forVoice(t).match(/[^.!?…:;]+[.!?…:;]*\s*/g) || [forVoice(t)];
    this.webLen = forVoice(t).length; this.webPos = 0;
    let base = 0;
    const next = () => {
      if (this.current !== token) return;
      const p = parts.shift();
      if (p) { this.webPos = base; base += p.length; }
      if (!p || !p.trim()) { if (!parts.length) done(); else next(); return; }
      const u = new SpeechSynthesisUtterance(p.trim());
      u.lang = this.voice ? this.voice.lang : 'fr-CA';
      if (this.voice) u.voice = this.voice;
      u.rate = VOICE_RATE * this.rate;
      u.volume = this.volume;
      const from = this.webPos;
      u.onboundary = (e) => { if (this.current === token) this.webPos = from + (e.charIndex || 0); };
      u.onend = () => (parts.length ? next() : done());
      u.onerror = done;
      this.synth.speak(u);
    };
    next();
  }

  stop() {
    const was = !!this.current;
    this.pending = [];
    this.current = null;
    this.paused = false;
    if (this.synth) this.synth.cancel();
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); }
    if (was) this.changed();
  }

  // Pause : la phrase en cours s'arrête là où elle est et reprend au même endroit
  pause() {
    if (!this.current || this.paused) return;
    this.paused = true;
    if (this.audio && !this.audio.paused) this.audio.pause();
    if (this.synth && this.synth.speaking) this.synth.pause();
    this.changed();
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    // reprendre seulement la voix qui parlait (enregistrement OU voix de l'ordinateur, jamais les deux)
    if (this.via === 'audio') { if (this.audio && this.audio.src && this.audio.paused && this.current) this.audio.play().catch(() => {}); }
    else if (this.synth) this.synth.resume();
    this.changed();
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.stop();
  }
}
