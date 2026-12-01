// Voix neuronale gratuite (Piper, logiciel libre, licence MIT) exécutée dans le navigateur.
// Utilisée quand le navigateur n'offre pas de voix « naturelle » en ligne (Edge en offre ; Chrome et
// Firefox, non). Tout se fait dans un Web Worker pour ne pas figer la scène 3D :
//   - onnxruntime-web (cdnjs) fait tourner le modèle de voix ;
//   - piper_phonemize (jsDelivr, espeak-ng compilé en WebAssembly) convertit le texte en phonèmes ;
//   - le modèle français (Hugging Face, ~60 Mo) est téléchargé une seule fois, puis gardé en cache.
// Sans Internet, rien ne se charge et le narrateur garde les voix de base du navigateur.

export const PIPER_URLS = {
  ort: 'https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/',
  phon: 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize',
  // voix « siwis » (féminine, français), qualité moyenne : bon compromis taille / naturel
  model: 'https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/fr/fr_FR/siwis/medium/fr_FR-siwis-medium.onnx',
};

// Code du worker : fonction autonome (aucune variable extérieure), convertie en texte puis en Blob.
function workerMain() {
  let ort, cfg, session, phonModule, phonData, ratio = 1;

  async function cached(url) {
    let cache = null;
    try { cache = await caches.open('voix-piper-v1'); } catch (e) { cache = null; } // file:// ou navigation privée
    if (cache) {
      try { const hit = await cache.match(url); if (hit) return hit; } catch (e) { /* cache illisible */ }
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status + ' : ' + url);
    if (cache) { try { await cache.put(url, res.clone()); } catch (e) { /* quota : tant pis */ } }
    return res;
  }

  async function init(u) {
    ratio = u.rate || 1;
    importScripts(u.ort + 'ort.min.js', u.phon + '.js');
    ort = self.ort;
    ort.env.wasm.wasmPaths = u.ort;
    ort.env.wasm.numThreads = 1; // pas d'isolation cross-origin : un seul fil
    const [wasm, data, json, model] = await Promise.all([
      cached(u.phon + '.wasm').then((r) => r.arrayBuffer()),
      cached(u.phon + '.data').then((r) => r.arrayBuffer()),
      cached(u.model + '.json').then((r) => r.json()),
      cached(u.model).then((r) => r.arrayBuffer()),
    ]);
    cfg = json;
    phonModule = await WebAssembly.compile(wasm);
    phonData = data;
    session = await ort.InferenceSession.create(new Uint8Array(model));
  }

  // espeak-ng (via piper_phonemize) : texte -> identifiants de phonèmes du modèle
  function phonemize(text) {
    return new Promise((resolve, reject) => {
      let done = false;
      self.createPiperPhonemize({
        instantiateWasm(imports, cb) { WebAssembly.instantiate(phonModule, imports).then((inst) => cb(inst, phonModule)); return {}; },
        getPreloadedPackage: () => phonData,
        locateFile: (f) => f,
        print(line) {
          if (done) return;
          try { const ids = JSON.parse(line).phoneme_ids; done = true; resolve(ids); } catch (e) { /* autre sortie */ }
        },
        printErr() {},
      }).then((m) => {
        try { m.callMain(['-l', cfg.espeak.voice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']); } catch (e) { /* fin du programme (exit) */ }
        if (!done) setTimeout(() => { if (!done) reject(new Error('phonèmes introuvables')); }, 50);
      }).catch(reject);
    });
  }

  function wav(samples, rate) {
    const n = samples.length, v = new DataView(new ArrayBuffer(44 + n * 2));
    const str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
    v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, samples[i])); v.setInt16(44 + i * 2, s < 0 ? s * 32768 : s * 32767, true); }
    return v.buffer;
  }

  async function speak(text) {
    const ids = await phonemize(text);
    const inf = cfg.inference || {};
    const feeds = {
      input: new ort.Tensor('int64', BigInt64Array.from(ids.map((x) => BigInt(x))), [1, ids.length]),
      input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
      // length_scale plus petit = débit plus rapide (même effet que « vitesse 1,1 »)
      scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale ?? 0.667, (inf.length_scale ?? 1) / ratio, inf.noise_w ?? 0.8]), [3]),
    };
    if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([BigInt(0)]), [1]);
    const out = await session.run(feeds);
    return wav(out.output.data, cfg.audio.sample_rate);
  }

  let chain = Promise.resolve(); // une synthèse à la fois
  self.onmessage = (e) => {
    const m = e.data;
    if (m.type === 'init') {
      init(m.urls).then(() => self.postMessage({ type: 'ready' }), (err) => self.postMessage({ type: 'failed', error: String(err && err.message || err) }));
    } else if (m.type === 'speak') {
      chain = chain.then(() => speak(m.text)).then(
        (buf) => self.postMessage({ type: 'audio', id: m.id, buf }, [buf]),
        (err) => self.postMessage({ type: 'error', id: m.id, error: String(err && err.message || err) }));
    }
  };
}

export class PiperVoice {
  constructor(rate = 1) {
    this.rate = rate;
    this.state = 'idle'; // idle → loading → ready | failed
    this.audio = new Map(); // texte -> Promise<URL de l'audio>
    this.waiting = new Map(); // id -> { resolve, reject }
    this.seq = 0;
    this.onstate = null;
  }

  setState(s) { this.state = s; if (this.onstate) this.onstate(s); }

  // Démarre le téléchargement (une seule fois). Sans Internet ou sans Worker : échec silencieux.
  // Après un échec, nouvel essai possible une minute plus tard (Internet revenu entre-temps).
  load(urls = PIPER_URLS) {
    if (this.state === 'failed' && this.failedAt && Date.now() - this.failedAt > 60000) this.state = 'idle';
    if (this.state !== 'idle') return;
    if (typeof Worker === 'undefined' || typeof WebAssembly === 'undefined' || typeof BigInt64Array === 'undefined'
      || (typeof navigator !== 'undefined' && navigator.onLine === false)) { this.setState('failed'); return; }
    try {
      const blob = new Blob([`(${workerMain.toString()})();`], { type: 'text/javascript' });
      this.worker = new Worker(URL.createObjectURL(blob));
    } catch (e) { this.setState('failed'); return; }
    this.setState('loading');
    this.worker.onerror = () => this.fail();
    this.worker.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'ready') this.setState('ready');
      else if (m.type === 'failed') { console.info('Voix neuronale indisponible :', m.error); this.fail(); }
      else {
        const w = this.waiting.get(m.id);
        if (!w) return;
        this.waiting.delete(m.id);
        if (m.type === 'audio') w.resolve(URL.createObjectURL(new Blob([m.buf], { type: 'audio/wav' })));
        else w.reject(new Error(m.error));
      }
    };
    this.worker.postMessage({ type: 'init', urls: { ...urls, rate: this.rate } });
  }

  fail() {
    this.failedAt = Date.now();
    this.setState('failed');
    this.waiting.forEach((w) => w.reject(new Error('voix neuronale indisponible')));
    this.waiting.clear();
    if (this.worker) { this.worker.terminate(); this.worker = null; }
  }

  // Audio d'une phrase (mis en cache : chaque phrase n'est synthétisée qu'une fois)
  get(text) {
    if (this.audio.has(text)) return this.audio.get(text);
    if (this.state !== 'ready') return Promise.reject(new Error('voix neuronale non prête'));
    const id = ++this.seq;
    const p = new Promise((resolve, reject) => { this.waiting.set(id, { resolve, reject }); });
    p.catch(() => this.audio.delete(text));
    this.audio.set(text, p);
    this.worker.postMessage({ type: 'speak', id, text });
    return p;
  }
}
