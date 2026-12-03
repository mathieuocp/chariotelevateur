// Outil de remarques pour la révision du contenu : le spécialiste dicte (ou écrit) une correction ;
// l'endroit où il se trouve dans la formation est noté automatiquement. « Envoyer » l'enregistre
// directement dans la feuille de remarques (service Google Apps Script, voir tools/remarques-apps-script.gs),
// lue chaque soir par la tâche planifiée. Sans connexion, la remarque attend dans le navigateur et
// repart toute seule. Tant que l'adresse du service n'est pas configurée : copie + page claude.ai.
// Le bouton est toujours offert : dans les outils du coin supérieur droit sur les pages du menu,
// et en languette au bord droit de l'écran pendant les démonstrations, la conduite, les quiz, etc.

export const REMARQUES_URL = 'https://claude.ai/artifact/F8QK2WLsz7RUG3KkBJvYkF';
// adresse « /exec » du service Apps Script (déploiement « Application Web », accès : tout le monde)
export const REMARQUES_ENDPOINT = '';
const QUEUE_KEY = 'remarques-en-attente';

const $ = (s, r = document) => r.querySelector(s);

export class Remarque {
  /** @param {() => {section: string, lieu: string}} context */
  constructor(context, version, onOpen = null) {
    this.context = context;
    this.onOpen = onOpen;
    this.version = version;
    this.rec = null;
    this.listening = false;
    this.build();
    this.flush();
    window.addEventListener('online', () => this.flush());
  }

  build() {
    const btn = document.createElement('button');
    btn.id = 'rq-btn';
    btn.type = 'button';
    btn.className = 'rq-btn';
    btn.title = 'Noter une remarque sur cette page (dictée ou texte)';
    btn.setAttribute('aria-label', 'Remarque');
    btn.innerHTML = '<span aria-hidden="true">💬</span><span class="rq-l">Remarque</span>';
    btn.addEventListener('click', () => this.open());
    this.btn = btn;
    this.place();
    // le menu (et ses outils du coin supérieur droit) est masqué pendant les démos, la conduite, etc.
    const menu = document.querySelector('#menu');
    if (menu) new MutationObserver(() => this.place()).observe(menu, { attributes: true, attributeFilter: ['class'] });

    const dlg = document.createElement('dialog');
    dlg.id = 'rq-dlg';
    dlg.className = 'rq-dlg';
    dlg.innerHTML = `
      <form method="dialog" class="rq-form">
        <h2>Remarque sur la formation</h2>
        <p class="rq-ctx"><b>Section :</b> <span id="rq-sec"></span><br><b>Endroit :</b> <input id="rq-lieu" type="text" maxlength="200"></p>
        <label for="rq-txt">Ce qu'il faut corriger</label>
        <textarea id="rq-txt" rows="6" maxlength="5000" placeholder="Dites ou écrivez ce qui ne va pas et ce qu'il faudrait à la place."></textarea>
        <p id="rq-partial" class="rq-partial" aria-live="polite"></p>
        <p id="rq-msg" class="rq-msg" role="status"></p>
        <div class="rq-acts">
          <button type="button" id="rq-mic" class="rq-mic">🎤 Dicter</button>
          <button type="button" id="rq-send" class="primary">${REMARQUES_ENDPOINT ? 'Envoyer' : 'Copier et ouvrir les remarques'}</button>
          <button type="submit" value="close">Fermer</button>
        </div>
      </form>`;
    document.body.append(dlg);
    this.dlg = dlg;
    this.txt = $('#rq-txt', dlg);
    $('#rq-mic', dlg).addEventListener('click', () => this.toggleMic());
    $('#rq-send', dlg).addEventListener('click', () => this.send());
    dlg.addEventListener('close', () => this.stopMic());
    // les touches tapées dans la fenêtre ne doivent pas piloter le chariot
    dlg.addEventListener('keydown', (e) => e.stopPropagation());
    dlg.addEventListener('keyup', (e) => e.stopPropagation());
  }

  place() {
    const menu = document.querySelector('#menu');
    const tools = document.querySelector('.top-tools');
    const inMenu = menu && tools && !menu.classList.contains('hidden');
    const target = inMenu ? tools : document.body;
    if (inMenu) {
      const gear = tools.querySelector('.gear-btn');
      if (this.btn.parentNode !== tools || this.btn.nextSibling !== gear) tools.insertBefore(this.btn, gear);
    } else if (this.btn.parentNode !== target) target.append(this.btn);
    this.btn.classList.toggle('rq-float', !inMenu);
  }

  open() {
    if (this.onOpen) try { this.onOpen(); } catch {}
    const c = this.context() || {};
    $('#rq-sec', this.dlg).textContent = c.section || '';
    $('#rq-lieu', this.dlg).value = c.lieu || '';
    $('#rq-msg', this.dlg).textContent = '';
    if (!this.dlg.open) this.dlg.showModal();
    this.txt.focus();
  }

  say(t) { $('#rq-msg', this.dlg).textContent = t; }

  // Reconnaissance vocale du navigateur (Chrome, Edge, Safari). Ailleurs : micro du clavier.
  toggleMic() {
    if (this.listening) { this.stopMic(); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      this.say('Dictée non offerte par ce navigateur : utilisez le micro 🎤 du clavier (téléphone, tablette) ou Windows + H.');
      this.txt.focus();
      return;
    }
    const rec = new SR();
    rec.lang = 'fr-CA';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let partial = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i], t = r[0].transcript;
        if (r.isFinal) {
          const v = this.txt.value;
          this.txt.value = v + (v && !/\s$/.test(v) ? ' ' : '') + t.trim();
        } else partial += t;
      }
      $('#rq-partial', this.dlg).textContent = partial;
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') this.say('Micro refusé : autorisez le micro pour ce site, ou écrivez la remarque.');
      else if (e.error === 'no-speech') this.say('Aucune parole entendue.');
      else if (e.error !== 'aborted') this.say('La dictée a échoué (' + e.error + ').');
    };
    rec.onend = () => {
      this.listening = false; this.rec = null; this.syncMic(); $('#rq-partial', this.dlg).textContent = '';
      const w = this.endWait; this.endWait = null; if (w) w();
    };
    try { rec.start(); } catch { return; }
    this.rec = rec;
    this.listening = true;
    this.say('Parlez : le texte s’ajoute à la remarque.');
    this.syncMic();
  }

  stopMic() { if (this.rec) try { this.rec.stop(); } catch {} }

  // arrête la dictée et attend les derniers mots (au plus 2 s)
  finishMic() {
    if (!this.rec) return Promise.resolve();
    return new Promise((res) => { this.endWait = res; this.stopMic(); setTimeout(res, 2000); });
  }

  queue() { try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch { return []; } }
  saveQueue(q) { try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q)); } catch {} }

  async post(r) {
    // « no-cors » + text/plain : requête simple, sans prévol ; la réponse est opaque
    await fetch(REMARQUES_ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(r) });
  }

  async flush() {
    if (!REMARQUES_ENDPOINT || this.flushing) return;
    let q = this.queue();
    if (!q.length) return;
    this.flushing = true;
    while (q.length) {
      try { await this.post(q[0]); } catch { break; }
      q = this.queue().filter((x) => x.id !== q[0].id);
      this.saveQueue(q);
    }
    this.flushing = false;
  }

  syncMic() {
    const b = $('#rq-mic', this.dlg);
    b.textContent = this.listening ? '⏹ Arrêter la dictée' : '🎤 Dicter';
    b.classList.toggle('on', this.listening);
  }

  async send() {
    const btn = $('#rq-send', this.dlg);
    if (btn.disabled) return;
    btn.disabled = true;
    await this.finishMic();
    btn.disabled = false;
    const t = this.txt.value.trim();
    if (!t) { this.say('La remarque est vide : appuyez sur Dicter, parlez, puis Envoyer.'); return; }
    const section = $('#rq-sec', this.dlg).textContent, lieu = $('#rq-lieu', this.dlg).value.trim();
    if (REMARQUES_ENDPOINT) {
      const r = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), cree: new Date().toISOString(),
        section, lieu, texte: t, version: this.version, appareil: navigator.userAgent.slice(0, 200) };
      this.saveQueue([...this.queue(), r]);
      this.txt.value = '';
      btn.disabled = true;
      await this.flush();
      btn.disabled = false;
      const left = this.queue().some((x) => x.id === r.id);
      this.say(left ? 'Pas de connexion : la remarque est gardée et partira automatiquement. Vous pouvez continuer.'
        : '✔ Remarque enregistrée. Dictez la suivante, ou fermez.');
      return;
    }
    const block = `Section : ${section}\nEndroit : ${lieu}\nVersion : ${this.version}\n\n${t}`;
    let copied = false;
    try { await navigator.clipboard.writeText(block); copied = true; } catch {}
    if (!copied) {
      // repli : sélectionner le texte pour une copie manuelle
      this.txt.value = block; this.txt.select();
      try { copied = document.execCommand('copy'); } catch {}
    }
    window.open(REMARQUES_URL, '_blank', 'noopener');
    if (copied) {
      this.txt.value = '';
      this.say('Remarque copiée. Dans la page qui s\u2019ouvre, cliquez dans « Remarque », collez (Ctrl + V ou appui long → Coller), puis Envoyer.');
    } else this.say('Copiez ce texte (Ctrl + C), puis collez-le dans la page qui s\u2019ouvre.');
  }
}
