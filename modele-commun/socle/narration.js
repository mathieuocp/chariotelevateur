// Narration : une phrase à la fois. Une phrase commencée se termine toujours, sauf si le participant agit.
// 1. enregistrement voix/<langue>/<clé>.mp3 ; 2. sinon, voix de l'appareil ; 3. sinon, silence de la même durée.
import { clean, forVoice, voiceKey } from '../../src/voice-text.js';

const DEBIT = 13;   // caractères par seconde : durée prévue d'une phrase, pour le garde-fou

export class Narration {
  constructor({ dossier, langue, cles, active }) {
    Object.assign(this, { dossier, langue, active });
    this.cles = new Set(cles);
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.numero = 0;
    this.file = null;
    this.suspendue = false;
    this.geste = false;
    // les navigateurs refusent le son avant le premier geste du participant
    const g = () => { this.geste = true; };
    addEventListener('pointerdown', g, { capture: true, once: true });
    addEventListener('keydown', g, { capture: true, once: true });
  }

  prechauffer(textes) {
    for (const t of textes.flat()) {
      const k = voiceKey(t);
      if (this.cles.has(k)) fetch(`${this.dossier}${k}.mp3`).catch(() => {});
    }
  }

  // Dit une phrase, ou plusieurs l'une après l'autre. Un geste du participant l'a demandé : la phrase en cours s'arrête.
  // Promesse tenue à la fin : true si tout est dit, false si le participant a coupé la voix.
  async dire(textes) {
    this.couper();
    const n = this.numero;
    for (const t of [textes].flat().filter(Boolean)) {
      if (!await this.phrase(t) || n !== this.numero) return false;
    }
    if (n !== this.numero) return false;
    if (this.file) { const f = this.file; this.file = null; return this.dire(f); }
    return true;
  }

  // Même chose, mais demandé par la formation : attend la fin de ce qui se dit. Seule la dernière demande est gardée.
  ensuite(textes) {
    if (this.fin) this.file = textes; else this.dire(textes);
  }

  phrase(texte) {
    if (!this.active || !this.geste) return Promise.resolve(true);
    const n = this.numero, cle = voiceKey(texte), duree = clean(texte).length / DEBIT + 1.5;
    this.parole = null;
    return new Promise((resoudre) => {
      this.fin = (ok) => { clearTimeout(this.garde); this.fin = null; resoudre(ok); };
      const finir = () => { if (n === this.numero) this.fin?.(true); };
      // garde-fou : si le son se bloque, la formation continue. Il attend aussi pendant une pause.
      const garder = (s) => {
        this.garde = setTimeout(() => (this.suspendue && n === this.numero ? garder(1) : finir()), s * 1000);
      };
      garder(duree * 2 + 4);
      const appareil = () => {
        if (n !== this.numero) return;
        const s = window.speechSynthesis;
        if (!s) { clearTimeout(this.garde); garder(duree); return; }
        const u = new SpeechSynthesisUtterance(forVoice(clean(texte)));
        u.lang = this.langue;
        u.voice = s.getVoices().find((v) => v.lang.replace('_', '-') === this.langue)
          || s.getVoices().find((v) => v.lang.startsWith(this.langue.slice(0, 2))) || null;
        u.onend = finir;
        u.onerror = () => { if (n === this.numero) { clearTimeout(this.garde); garder(duree); } };
        this.parole = u;
        s.speak(u);
      };
      if (!this.cles.has(cle)) { appareil(); return; }
      this.audio.src = `${this.dossier}${cle}.mp3`;
      this.audio.onended = finir;
      this.audio.onerror = appareil;
      this.audio.play().catch((e) => { if (e.name !== 'AbortError') appareil(); });
    });
  }

  // Tenue dès que la phrase demandée se fait entendre, ou s'il n'y a rien à dire ; au plus tard après 2 s.
  partie() {
    if (!this.fin || !this.cles.size || this.parole) return Promise.resolve();
    return new Promise((f) => { this.audio.addEventListener('playing', f, { once: true }); setTimeout(f, 2000); if (!this.audio.paused && this.audio.currentTime > 0) f(); });
  }

  suspendre() { this.suspendue = true; this.audio.pause(); window.speechSynthesis?.pause(); }

  reprendre() {
    if (!this.suspendue) return;
    this.suspendue = false;
    if (this.fin && this.audio.src && !this.audio.ended && !this.parole) this.audio.play().catch(() => {});
    window.speechSynthesis?.resume();
  }

  couper() {
    this.numero++;
    this.file = null;
    this.suspendue = false;
    this.audio.onended = this.audio.onerror = null;
    this.audio.pause();
    if (this.parole) { this.parole = null; window.speechSynthesis.cancel(); }
    this.fin?.(false);
  }
}
