// Narration des démonstrations, en français, gratuite. Trois niveaux, du meilleur au plus simple :
//   1. voix « naturelle » en ligne du navigateur (Edge : Microsoft Sylvie, Jean, Antoine… Natural ;
//      Chrome : Google français) : excellente, demande Internet ;
//   2. sinon, voix neuronale Piper téléchargée et exécutée dans le navigateur (voir piper-voice.js) ;
//   3. sans Internet : voix de base installée sur l'ordinateur.
// Débit par défaut : 1,1 (à 1, la narration est un peu lourde à écouter).
// Indépendante du son de la scène (moteur, klaxon, chocs) : on peut couper la voix et garder les bruits.
// Une phrase à la fois ; si une nouvelle légende arrive pendant qu'on parle, elle attend la fin de la
// phrase en cours (seule la plus récente est gardée en attente).

import { PiperVoice } from './piper-voice.js';

export const VOICE_RATE = 1.1;

// Note d'une voix : français du Québec, puis voix neuronale / en ligne, puis voix locale
function score(v) {
  if (!/^fr/i.test(v.lang)) return -1;
  let s = 0;
  if (/natural|neural|online/i.test(v.name)) s += 20; // voix neuronales d'Edge
  else if (/google/i.test(v.name)) s += 10; // voix en ligne de Chrome
  if (/fr[-_]CA/i.test(v.lang)) s += 5;
  if (v.localService) s += 1;
  return s;
}
const isPremium = (v) => !!v && (score(v) >= 10);

export class Narrator {
  constructor() {
    this.synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
    this.enabled = true;
    this.voice = null; // meilleure voix du navigateur
    this.localVoice = null; // meilleure voix installée (hors ligne)
    this.current = null;
    this.pending = null;
    this.piper = new PiperVoice(VOICE_RATE);
    this.audio = typeof Audio !== 'undefined' ? new Audio() : null;
    if (this.synth) {
      const pick = () => {
        const vs = this.synth.getVoices().filter((v) => score(v) >= 0).sort((a, b) => score(b) - score(a));
        this.voice = vs[0] || null;
        this.localVoice = vs.find((v) => v.localService) || null;
      };
      pick();
      this.synth.addEventListener?.('voiceschanged', pick);
    }
  }

  get available() { return !!this.synth || this.piper.state !== 'failed'; }
  get speaking() { return !!(this.current || this.pending); }

  // Moteur utilisé : 'navigateur' (voix naturelle), 'piper' (voix neuronale) ou 'base'
  get engine() {
    if (isPremium(this.voice) && this.online()) return 'navigateur';
    if (this.piper.state === 'ready') return 'piper';
    return 'base';
  }

  online() { return typeof navigator === 'undefined' || navigator.onLine !== false; }

  // À appeler avant une démonstration : charge la voix neuronale si le navigateur n'a pas de voix
  // naturelle, puis prépare d'avance l'audio des phrases (texts) pour qu'il soit prêt à temps.
  prepare(texts = []) {
    if (!this.enabled) return;
    if (!(isPremium(this.voice) && this.online())) this.piper.load();
    if (this.piper.state === 'ready') texts.forEach((t) => { const c = this.forVoice(this.clean(t)); if (c) this.piper.get(c).catch(() => {}); });
    else if (this.piper.state === 'loading' && texts.length) {
      const prev = this.piper.onstate;
      this.piper.onstate = (s) => { this.piper.onstate = prev; if (prev) prev(s); if (s === 'ready') this.prepare(texts); };
    }
  }

  // Texte lisible : sans emojis ni symboles décoratifs
  clean(t) {
    return String(t || '').replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '').replace(/≈/g, 'environ').replace(/\s+/g, ' ').trim();
  }

  // Pour la voix neuronale (espeak) : unités en toutes lettres, MAJUSCULES d'insistance en minuscules
  forVoice(t) {
    return t
      .replace(/(\d)\s*km\/h/g, '$1 kilomètres-heure')
      .replace(/(\d)\s*m\/s²/g, '$1 mètres par seconde carrée')
      .replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g, (x, d, u) => `${d} ${{ kg: 'kilos', cm: 'centimètres', mm: 'millimètres', m: 'mètres' }[u]}`)
      .replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g, (w) => (/^(RSST|CSA|ÉPI|SIMDUT)$/.test(w) ? w : w.toLowerCase()))
      .replace(/…/g, '.');
  }

  // interrupt : coupe ce qui se dit (changement de scène) ; sinon la phrase attend la fin de la précédente
  say(text, interrupt = false) {
    if (!this.enabled) return;
    const t = this.clean(text);
    if (!t) return;
    if (interrupt) this.stop();
    if (this.current) { this.pending = t; return; }
    this.start(t);
  }

  start(t) {
    const token = {};
    this.current = token;
    const done = () => {
      if (this.current !== token) return;
      this.current = null;
      if (this.pending) { const n = this.pending; this.pending = null; this.start(n); }
    };
    const engine = this.engine;
    if (engine === 'piper' && this.audio) {
      this.piper.get(this.forVoice(t)).then((url) => {
        if (this.current !== token) return;
        this.audio.onended = done;
        this.audio.onerror = () => { if (this.current === token) this.speakWeb(t, token, done, this.localVoice); };
        this.audio.src = url;
        this.audio.play().catch(() => { if (this.current === token) this.speakWeb(t, token, done, this.localVoice); });
      }, () => { if (this.current === token) this.speakWeb(t, token, done, this.localVoice); });
      return;
    }
    this.speakWeb(t, token, done, engine === 'navigateur' ? this.voice : (this.localVoice || this.voice));
  }

  speakWeb(t, token, done, voice) {
    if (!this.synth) { done(); return; }
    const u = new SpeechSynthesisUtterance(t);
    u.lang = voice ? voice.lang : 'fr-CA';
    if (voice) u.voice = voice;
    u.rate = VOICE_RATE;
    let started = false;
    u.onstart = () => { started = true; };
    u.onend = done;
    u.onerror = () => {
      // voix en ligne inaccessible (Internet coupé) : on repasse sur une voix installée
      if (!started && voice && !voice.localService && this.localVoice && this.current === token) {
        this.voice = this.localVoice;
        this.speakWeb(t, token, done, this.localVoice);
      } else done();
    };
    this.synth.speak(u);
  }

  stop() {
    this.pending = null;
    this.current = null;
    if (this.synth) this.synth.cancel();
    if (this.audio) { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); }
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.stop();
  }
}
