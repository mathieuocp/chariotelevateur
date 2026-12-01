// Narration des démonstrations : synthèse vocale du navigateur (Web Speech API), en français.
// Indépendante du son de la scène (moteur, klaxon, chocs) : on peut couper la voix et garder les bruits.
// Une phrase à la fois ; si une nouvelle légende arrive pendant qu'on parle, elle attend la fin de la
// phrase en cours (seule la plus récente est gardée en attente).

export class Narrator {
  constructor() {
    this.synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;
    this.enabled = true;
    this.voice = null;
    this.current = null;
    this.pending = null;
    if (this.synth) {
      const pick = () => {
        const vs = this.synth.getVoices().filter((v) => /^fr/i.test(v.lang));
        // de préférence une voix du Québec, puis une voix locale (fonctionne hors ligne), puis toute voix française
        this.voice = vs.find((v) => /fr[-_]CA/i.test(v.lang)) || vs.find((v) => v.localService) || vs[0] || null;
      };
      pick();
      this.synth.addEventListener?.('voiceschanged', pick);
    }
  }

  get available() { return !!this.synth; }
  get speaking() { return !!(this.current || this.pending); }

  // Texte lisible : sans emojis ni symboles décoratifs
  clean(t) {
    return String(t || '').replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu, '').replace(/≈/g, 'environ').replace(/\s+/g, ' ').trim();
  }

  // interrupt : coupe ce qui se dit (changement de scène) ; sinon la phrase attend la fin de la précédente
  say(text, interrupt = false) {
    if (!this.synth || !this.enabled) return;
    const t = this.clean(text);
    if (!t) return;
    if (interrupt) this.stop();
    if (this.current) { this.pending = t; return; }
    this.start(t);
  }

  start(t) {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = this.voice ? this.voice.lang : 'fr-CA';
    if (this.voice) u.voice = this.voice;
    u.rate = 1.05;
    const done = () => {
      if (this.current !== u) return;
      this.current = null;
      if (this.pending) { const n = this.pending; this.pending = null; this.start(n); }
    };
    u.onend = done; u.onerror = done;
    this.current = u;
    this.synth.speak(u);
  }

  stop() {
    this.pending = null;
    this.current = null;
    if (this.synth) this.synth.cancel();
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) this.stop();
  }
}
