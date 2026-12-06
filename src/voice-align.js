// Alignement d'un enregistrement de narration sur son texte, sans données préparées à l'avance :
// les pauses de la voix (silences) correspondent à la ponctuation (virgule, deux-points, point…).
// On détecte les silences dans le son, on les associe dans l'ordre à la ponctuation du texte
// (programmation dynamique : une pause peut manquer, ou une pause peut ne correspondre à aucun signe),
// puis on interpole entre ces repères. Sert à surligner au bon moment ce que le narrateur nomme.

// samples : Float32Array (mono), rate : fréquence d'échantillonnage, text : texte lu (tel qu'envoyé à la voix).
// Retourne des repères [{ t: secondes, c: indice de caractère }] croissants.
export function alignVoice(samples, rate, text) {
  const hop = Math.round(rate * 0.01), n = Math.floor(samples.length / hop);
  const rms = new Float32Array(n);
  let peak = 0;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = i * hop, e = j + hop; j < e; j++) s += samples[j] * samples[j];
    rms[i] = Math.sqrt(s / hop);
    if (rms[i] > peak) peak = rms[i];
  }
  const dur = samples.length / rate, len = text.length;
  if (!peak || !len) return [{ t: 0, c: 0 }, { t: dur, c: len }];
  const thr = peak * 0.03;                       // ≈ -30 dB sous le plus fort : silence
  const quiet = (i) => rms[i] < thr;
  let a = 0; while (a < n && quiet(a)) a++;      // début de la parole
  let b = n - 1; while (b > a && quiet(b)) b--;  // fin de la parole
  const t0 = a * 0.01, t1 = (b + 1) * 0.01;
  // silences d'au moins 0,1 s à l'intérieur de la parole
  const sil = [];
  for (let i = a; i <= b; i++) {
    if (!quiet(i)) continue;
    let j = i; while (j <= b && quiet(j)) j++;
    if (j - i >= 10) sil.push({ s: i * 0.01, e: j * 0.01 });
    i = j;
  }
  // ponctuation suivie d'une espace (fin de proposition), sauf à la toute fin du texte
  const pun = [];
  for (let i = 0; i < len - 1; i++) if (/[,;:.!?…]/.test(text[i]) && /\s/.test(text[i + 1])) pun.push(i + 1);
  // programmation dynamique : coût = écart entre le moment prévu (vitesse moyenne) et la pause
  const P = pun.length, S = sil.length, skip = 0.8;
  const tLin = (c) => t0 + (c / len) * (t1 - t0);
  const D = Array.from({ length: P + 1 }, () => new Float64Array(S + 1).fill(Infinity));
  const W = Array.from({ length: P + 1 }, () => new Int8Array(S + 1));
  D[0][0] = 0;
  for (let i = 0; i <= P; i++) for (let j = 0; j <= S; j++) {
    const d = D[i][j]; if (d === Infinity) continue;
    if (i < P && j < S) { const m = (sil[j].s + sil[j].e) / 2, v = d + Math.abs(tLin(pun[i]) - m); if (v < D[i + 1][j + 1]) { D[i + 1][j + 1] = v; W[i + 1][j + 1] = 1; } }
    if (i < P && d + skip < D[i + 1][j]) { D[i + 1][j] = d + skip; W[i + 1][j] = 2; }
    if (j < S && d + skip < D[i][j + 1]) { D[i][j + 1] = d + skip; W[i][j + 1] = 3; }
  }
  const pairs = [];
  for (let i = P, j = S; i > 0 || j > 0;) {
    const w = W[i][j];
    if (w === 1) { pairs.push([pun[i - 1], sil[j - 1]]); i--; j--; } else if (w === 2) i--; else j--;
  }
  pairs.reverse();
  const marks = [{ t: 0, c: 0 }, { t: t0, c: 0 }];
  for (const [c, s] of pairs) { marks.push({ t: s.s, c }); marks.push({ t: s.e, c }); }
  marks.push({ t: t1, c: len }, { t: dur + 1, c: len });
  return marks;
}

// Indice de caractère dit au temps t (interpolation entre les repères)
export function charAt(marks, t) {
  if (!marks || marks.length < 2) return 0;
  for (let k = 1; k < marks.length; k++) {
    const A = marks[k - 1], B = marks[k];
    if (t <= B.t) return B.t > A.t ? A.c + (B.c - A.c) * (t - A.t) / (B.t - A.t) : B.c;
  }
  return marks[marks.length - 1].c;
}
