// Dessins de l'inspection avant utilisation : un par point de vérification, en version conforme
// ou défectueuse. La défectuosité est dessinée sans être nommée : c'est à l'élève de la repérer.
// Style : dessin technique de manuel d'utilisation (traits d'encre, angles droits, hachures du sol).
// Repère : viewBox 200 × 130, sol à y = 118.

const INK = '#23272b', MUTE = '#4a4f55', Y = '#f5b800', STEEL = '#d6d6d0', PAPER = '#fbfaf7', TYRE = '#3a3d40',
  DARK = '#4a4f55', BG = '#f3eee6';

const svg = (body) => `<svg class="ic-svg" viewBox="0 0 200 130" aria-hidden="true" stroke-linejoin="miter" stroke-linecap="butt">${body}</svg>`;

// Sol : trait d'encre et hachures à 45° (identifiant unique par dessin et par variante).
const ground = (u, y = 118) => `<defs><pattern id="ic-h-${u}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width=".6"/></pattern></defs>
  <rect x="0" y="${y}" width="200" height="${130 - y}" fill="url(#ic-h-${u})"/><line x1="0" y1="${y}" x2="200" y2="${y}" stroke="${INK}" stroke-width="1.4"/>`;

// Étiquette technique : texte en capitales, ligne de rappel et point sur la pièce.
const tag = (t, x, y, anchor = 'start') => `<text x="${x}" y="${y}" fill="${INK}" font-size="7.5" font-weight="600" letter-spacing=".04em" text-anchor="${anchor}">${t}</text>`;
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width=".75" fill="none"/><circle cx="${x2}" cy="${y2}" r="1.5" fill="${INK}"/>`;
const note = (t, x, y, anchor = 'start') => `<text x="${x}" y="${y}" fill="${MUTE}" font-size="8.5" font-weight="600" text-anchor="${anchor}">${t}</text>`;

// Pointe de flèche pleine, orientée en degrés (0 = vers la droite).
const head = (x, y, deg, s = 1) => `<path d="M0 0 L${-6 * s} ${-2.6 * s} L${-6 * s} ${2.6 * s} Z" fill="${INK}" transform="translate(${x} ${y}) rotate(${deg})"/>`;

// Roue vue de côté : pneu, jante, moyeu.
const wheel = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${TYRE}" stroke="${INK}" stroke-width="1.4"/>
  <circle cx="${cx}" cy="${cy}" r="${(r * 0.45).toFixed(1)}" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/><circle cx="${cx}" cy="${cy}" r="1.6" fill="${INK}"/>`;

// Chariot vu de côté (élévation), avant vers la droite (x0 = arrière).
const truck = (x0 = 28) => {
  const x = (d) => x0 + d;
  return `
  <rect x="${x(28)}" y="29" width="4" height="43" fill="${Y}" stroke="${INK}" stroke-width="1.1"/>
  <path d="M${x(76)} 29 H${x(80)} L${x(86)} 72 H${x(82)} Z" fill="${Y}" stroke="${INK}" stroke-width="1.1"/>
  <rect x="${x(22)}" y="24" width="66" height="5" fill="${Y}" stroke="${INK}" stroke-width="1.2"/>
  <path d="M${x(36)} 72 V66 H${x(52)} V72 Z M${x(37)} 66 L${x(39)} 50 H${x(44)} L${x(43)} 66 Z" fill="${DARK}" stroke="${INK}" stroke-width="1"/>
  <path d="M${x(70)} 72 L${x(64)} 53 M${x(58)} 50 L${x(70)} 55" stroke="${INK}" stroke-width="1.6" fill="none"/>
  <path d="M${x(0)} 100 V70 L${x(6)} 62 H${x(24)} V72 H${x(90)} V100 H${x(92)} A16 16 0 0 0 ${x(60)} 100 H${x(34)} A14 14 0 0 0 ${x(6)} 100 Z" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>
  <path d="M${x(24)} 72 V86.5 M${x(4)} 75 H${x(20)}" stroke="${INK}" stroke-width=".75" fill="none"/>
  <path d="M${x(84)} 84 L${x(92)} 80" stroke="${INK}" stroke-width="2.4" fill="none"/>
  ${wheel(x(20), 106, 12)}${wheel(x(76), 104, 14)}
  <rect x="${x(92)}" y="18" width="7" height="98" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
  <path d="M${x(94.5)} 18 V116" stroke="${INK}" stroke-width=".7"/>
  <rect x="${x(99)}" y="76" width="4" height="40" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
  <path d="M${x(103)} 76 H${x(107)} V112 H${x(144)} L${x(147)} 114.5 V116 H${x(103)} Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>`;
};

// Volant vu de face (jante et branches tracées en double trait).
const steering = (cx, cy) => `
  <path d="M${cx} ${cy} L${cx - 38} ${cy - 12} M${cx} ${cy} L${cx + 38} ${cy - 12} M${cx} ${cy} V${cy + 42}" stroke="${INK}" stroke-width="9" fill="none"/>
  <path d="M${cx} ${cy} L${cx - 38} ${cy - 12} M${cx} ${cy} L${cx + 38} ${cy - 12} M${cx} ${cy} V${cy + 42}" stroke="${TYRE}" stroke-width="6.4" fill="none"/>
  <circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${INK}" stroke-width="13"/>
  <circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${TYRE}" stroke-width="10.4"/>`;

const ART = {
  fuites: (bad, u) => svg(`${ground(u)}
    ${bad ? `<ellipse cx="140" cy="118.5" rx="27" ry="3.2" fill="#2b2a27" stroke="${INK}" stroke-width="1"/>
      <path d="M120 119.5 l4 -2.4 M128 120.6 l6 -3.6 M138 121 l6 -3.6 M148 120.6 l6 -3.6 M157 119.6 l3 -1.8" stroke="#8a8f94" stroke-width=".6"/>` : ''}
    ${truck()}
    <path d="M128 40 q10 14 4 30 q-4 10 4 26" stroke="${INK}" stroke-width="3.4" fill="none"/>
    <path d="M128 40 q10 14 4 30 q-4 10 4 26" stroke="${MUTE}" stroke-width="1.6" fill="none"/>
    <rect x="125" y="37" width="6" height="4" fill="${STEEL}" stroke="${INK}" stroke-width=".9"/>
    ${bad ? `<ellipse cx="133.5" cy="73" rx="3.2" ry="4.2" fill="#2b2a27" stroke="${INK}" stroke-width=".8"/>
      <path class="ic-drip" d="M136 96 q-3 6 0 9 q3 -3 0 -9 Z" fill="#2b2a27" stroke="${INK}" stroke-width=".6"/>` : ''}`),

  // réservoir d'huile hydraulique avec voyant de niveau (repères MIN et MAX) et jauge d'huile moteur
  niveaux: (bad) => {
    const lvl = bad ? 92 : 54;   // surface du liquide dans le voyant (MAX = 44, MIN = 80)
    return svg(`
    <rect x="34" y="20" width="84" height="96" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="62" y="12" width="28" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <rect x="68" y="34" width="16" height="70" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/>
    <rect x="68" y="${lvl}" width="16" height="${104 - lvl}" fill="#b07a12" stroke="${INK}" stroke-width=".8"/>
    <path d="M62 44 H90 M62 80 H90" stroke="${INK}" stroke-width="1.2"/>
    ${tag('MAX', 94, 47)}${tag('MIN', 94, 83)}
    ${tag('HUILE HYDRAULIQUE', 76, 126, 'middle')}
    <g transform="translate(140 14)">
      <path d="M8 0 H18 V8 H8 Z" fill="${Y}" stroke="${INK}" stroke-width="1.1"/>
      <rect x="11" y="8" width="4" height="96" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <path d="M9 72 H17 M9 88 H17" stroke="${INK}" stroke-width="1.1"/>
      <rect x="11" y="78" width="4" height="26" fill="#2b2a27"/>
      ${tag('JAUGE', 13, -4, 'middle')}
    </g>`);
  },

  fourches: (bad, u) => svg(`${ground(u)}
    <path d="M58 14 H74 V96 Q74 102 80 102 H186 L190 112 H70 Q58 112 58 100 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M63 20 V96" stroke="${INK}" stroke-width=".6" stroke-dasharray="6 2 1.5 2"/>
    <rect x="52" y="20" width="28" height="12" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/><circle cx="66" cy="26" r="2.6" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/>
    ${tag('FOURCHE, VUE DE CÔTÉ', 92, 24)}
    ${tag('TIGE', 30, 62, 'end')}${lead(32, 59.5, 58, 59.5)}
    ${tag('TALON', 30, 108, 'end')}${lead(32, 105.5, 59.5, 105.5)}
    ${tag('LAME', 140, 92, 'middle')}${lead(140, 94.5, 140, 102)}
    ${bad ? `<path d="M74 88 L68.5 92 L72.5 96 L66 100 L70.5 104 L63.5 108.5" stroke="${INK}" stroke-width="2.2" fill="none"/>
      <path d="M68.5 92 L65 93.5 M66 100 L62.5 99.5" stroke="${INK}" stroke-width=".9" fill="none"/>` : ''}`),

  chaines: (bad, u) => {
    const chain = (cx, sag) => {
      let d = `<circle cx="${cx}" cy="11" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/><circle cx="${cx}" cy="11" r="1.2" fill="${INK}"/>`;
      for (let i = 0; i < 12; i++) {
        const t = (i / 11) * Math.PI;
        const dx = sag ? Math.sin(t) * 14 : 0;
        let ang = sag ? (-Math.atan2(14 * Math.cos(t) * (Math.PI / 11), 7.5) * 180) / Math.PI : 0;
        const twisted = sag && i === 6;
        if (twisted) ang += 38;
        const w = i % 2 ? 6 : 8;
        d += `<g transform="translate(${(cx + dx).toFixed(2)} ${18 + i * 7.5}) rotate(${ang.toFixed(1)})"><rect x="${-w / 2}" y="-4.3" width="${w}" height="8.6" fill="${PAPER}" stroke="${INK}" stroke-width="${twisted ? 1.6 : 1}"/><circle cy="-2.4" r="1.1" fill="${INK}"/><circle cy="2.4" r="1.1" fill="${INK}"/></g>`;
      }
      return d;
    };
    return svg(`${ground(u)}
      <rect x="30" y="6" width="12" height="112" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/><rect x="158" y="6" width="12" height="112" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M36 14 V118 M164 14 V118" stroke="${INK}" stroke-width=".6"/>
      <rect x="30" y="6" width="140" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
      <rect x="38" y="100" width="124" height="14" fill="${DARK}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M38 105 H162" stroke="${INK}" stroke-width=".7"/>
      <rect x="54" y="114" width="9" height="4" fill="${STEEL}" stroke="${INK}" stroke-width="1"/><rect x="137" y="114" width="9" height="4" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      ${chain(70, false)}${chain(130, bad)}
      ${tag('CHAÎNES', 100, 56, 'middle')}${tag('DE LEVÉE', 100, 65, 'middle')}`);
  },

  pneus: (bad, u) => {
    const P = (a, r) => { const t = (a * Math.PI) / 180; return `${(100 + r * Math.cos(t)).toFixed(1)} ${(66 + r * Math.sin(t)).toFixed(1)}`; };
    const grooves = [...Array(24)].map((_, i) => `M${P(i * 15, 42)} L${P(i * 15, 49.5)}`).join(' ');
    return svg(`${ground(u)}
    <circle cx="100" cy="66" r="50" fill="${TYRE}" stroke="${INK}" stroke-width="1.6"/>
    <path d="${grooves}" stroke="#8a8f94" stroke-width="1.3" fill="none"/>
    <circle cx="100" cy="66" r="42" fill="none" stroke="#8a8f94" stroke-width=".7"/>
    <circle cx="100" cy="66" r="28" fill="${STEEL}" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="100" cy="66" r="22" fill="none" stroke="${INK}" stroke-width=".7"/>
    <circle cx="100" cy="66" r="9" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/><circle cx="100" cy="66" r="2.4" fill="${INK}"/>
    ${[0, 72, 144, 216, 288].map((a) => `<circle cx="100" cy="50" r="2.6" fill="${PAPER}" stroke="${INK}" stroke-width=".8" transform="rotate(${a} 100 66)"/>`).join('')}
    ${bad ? `<path d="M${P(-60, 50.5)} L${P(-57, 41)} L${P(-51, 37)} L${P(-45, 40)} L${P(-39, 35.5)} L${P(-33, 42)} L${P(-29, 50.5)} Z" fill="${BG}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M${P(-51, 37)} L${P(-52, 33)} M${P(-39, 35.5)} L${P(-38, 31.5)}" stroke="${PAPER}" stroke-width=".9"/>` : ''}
    ${tag('BANDE DE', 4, 14)}${tag('ROULEMENT', 4, 23)}${lead(24, 25, 66, 31)}
    ${tag('JANTE', 196, 110, 'end')}${lead(166, 106, 117, 84)}`);
  },

  protege: (bad, u) => svg(`${ground(u)}
    <rect x="36" y="32" width="8" height="84" fill="${Y}" stroke="${INK}" stroke-width="1.3"/>
    ${bad ? `<path d="M156 32 H164 V54 L159 62 L164 70 V116 H156 V70 L151 62 L156 54 Z" fill="${Y}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M156 84 L159.5 87 L157.5 89.5 L161 92 L164 94.5" stroke="${INK}" stroke-width="1.6" fill="none"/>`
    : `<rect x="156" y="32" width="8" height="84" fill="${Y}" stroke="${INK}" stroke-width="1.3"/>`}
    <rect x="32" y="24" width="136" height="8" fill="${Y}" stroke="${INK}" stroke-width="1.4"/>
    ${[56, 76, 96, 116, 136].map((x) => `<rect x="${x}" y="18" width="8" height="6" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`).join('')}
    <rect x="94" y="88" width="16" height="30" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
    <rect x="80" y="78" width="44" height="10" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/>
    <rect x="86" y="50" width="32" height="28" fill="${DARK}" stroke="${INK}" stroke-width="1.2"/>
    <rect x="30" y="112" width="20" height="4" fill="${STEEL}" stroke="${INK}" stroke-width="1"/><rect x="150" y="112" width="20" height="4" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    <circle cx="40" cy="104" r="2.6" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/><circle cx="160" cy="104" r="2.6" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/>
    ${tag('PROTÈGE-CONDUCTEUR', 100, 12, 'middle')}`),

  propane: (bad, u) => {
    const strap = (d) => `<path d="${d}" stroke="${INK}" stroke-width="6.4" fill="none"/><path d="${d}" stroke="#8a8f94" stroke-width="4" fill="none"/>`;
    return svg(`${ground(u)}
    <path d="M10 118 V76 L18 68 H182 L190 76 V118" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="20" y="58" width="160" height="10" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M48 18 H138 A12 20 0 0 1 138 58 H48 A12 20 0 0 1 48 18 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M48 18 V58 M138 18 V58" stroke="${INK}" stroke-width=".7"/>
    <text x="102" y="42" fill="${INK}" font-size="10" font-weight="800" text-anchor="middle" letter-spacing="1">PROPANE</text>
    <rect x="149" y="30" width="13" height="16" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="167" cy="38" r="6" fill="${Y}" stroke="${INK}" stroke-width="1.2"/><path d="M161 38 H173 M167 32 V44" stroke="${INK}" stroke-width=".7"/>
    <rect x="173" y="35" width="5" height="6" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    <path d="M178 38 q8 0 9 14 V68" stroke="${INK}" stroke-width="3" fill="none"/>
    ${tag('RACCORD', 160, 11, 'middle')}${lead(162, 13.5, 175.5, 35)}
    ${bad ? `${strap('M64 6 V22 Q64 36 54 46')}${strap('M64 58 V66')}<rect x="59.5" y="59" width="9" height="5" fill="none" stroke="${INK}" stroke-width="1"/>
      <path class="ic-smell" d="M186 30 q4 -5 0 -10 q-4 -5 0 -10 M195 32 q4 -5 0 -10 q-4 -5 0 -10" stroke="${MUTE}" stroke-width="1.4" fill="none"/>`
    : `${strap('M64 15 V66')}<rect x="58" y="34" width="12" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>`}`);
  },

  // tuyau d'échappement sous l'arrière du chariot ; défectuosité : fissure, suie et fumée
  echappement: (bad, u) => svg(`${ground(u)}
    ${truck(52)}
    <path d="M58 96 H24 Q14 96 14 106" stroke="${INK}" stroke-width="7" fill="none"/>
    <path d="M58 96 H24 Q14 96 14 106" stroke="${STEEL}" stroke-width="4.4" fill="none"/>
    <rect x="28" y="90" width="22" height="12" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
    ${tag('ÉCHAPPEMENT', 4, 40)}${lead(22, 42.5, 36, 90)}
    ${bad ? `<ellipse cx="22" cy="95" rx="9" ry="6.5" fill="#3a3936" opacity=".8"/>
      <path d="M20 92 L23 95 L20.5 97.5 L24 100" stroke="${PAPER}" stroke-width="1.4" fill="none"/>
      <path class="ic-smell" d="M16 86 q4 -5 0 -10 q-4 -5 0 -10 M26 86 q4 -5 0 -10 q-4 -5 0 -10" stroke="${MUTE}" stroke-width="1.6" fill="none"/>` : ''}`),

  plaque: (bad) => svg(`
    <rect x="20" y="10" width="160" height="110" fill="${Y}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M24 14 H176 V116 H24 Z" fill="none" stroke="${INK}" stroke-width=".6"/>
    ${[[28, 18], [172, 18], [28, 112], [172, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/>`).join('')}
    ${bad ? `<rect x="46" y="26" width="114" height="74" fill="#dfa600" stroke="#8a6a00" stroke-width=".8"/>
      <circle cx="50.5" cy="30.5" r="2" fill="${INK}"/><circle cx="155.5" cy="30.5" r="2" fill="${INK}"/><circle cx="50.5" cy="95.5" r="2" fill="${INK}"/>
      <path d="M160 100 V85 L153 90 L149 95 L144 100 Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/>
      <circle cx="155.5" cy="95.5" r="2" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/>`
    : `<rect x="46" y="26" width="114" height="74" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/>
      <rect x="46" y="26" width="114" height="20" fill="${INK}"/>
      <text x="103" y="39.5" fill="${PAPER}" font-size="8.5" font-weight="800" text-anchor="middle" letter-spacing=".04em">PLAQUE DE CAPACITÉ</text>
      <path d="M50 65 H156 M50 79 H156" stroke="${INK}" stroke-width=".5"/>
      <text x="52" y="60" fill="${INK}" font-size="7.6">≤ 3,0 m : 2000 kg</text><text x="52" y="74" fill="${INK}" font-size="7.6">&gt; 3,0 m : 1200 kg</text>
      <text x="52" y="88" fill="${INK}" font-size="7.6">Centre de charge : 600 mm</text>
      ${[[50.5, 95.5], [155.5, 95.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${STEEL}" stroke="${INK}" stroke-width=".8"/>`).join('')}`}`),

  ceinture: (bad) => {
    const web = (x, w) => `<rect x="${x}" y="58" width="${w}" height="12" fill="#e8822a" stroke="${INK}" stroke-width="1.2"/>
      <path d="M${x + 2} 60.6 H${x + w - 2} M${x + 2} 67.4 H${x + w - 2}" stroke="${INK}" stroke-width=".5" stroke-dasharray="2 1.5"/>`;
    const dx = bad ? -16 : 0;
    return svg(`
    <g transform="translate(${dx} 0)">
      ${web(6, 74)}
      <path d="M76 55 H96 L100 59 H112 V69 H100 L96 73 H76 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
      <rect x="80" y="60" width="4" height="8" fill="${INK}"/><rect x="102" y="62" width="6" height="4" fill="none" stroke="${INK}" stroke-width=".8"/>
    </g>
    <rect x="106" y="48" width="32" height="32" fill="${DARK}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M106 59 H110 V69 H106" fill="none" stroke="${INK}" stroke-width=".8"/>
    <rect x="113" y="57" width="18" height="14" fill="#c0392b" stroke="${INK}" stroke-width="1.1"/>
    ${web(138, 56)}
    ${tag('BOUCLE', 122, 34, 'middle')}${lead(122, 36.5, 122, 48)}
    ${tag('LANGUETTE', 62, 34, 'middle')}${lead(62, 36.5, 86 + dx, 55)}
    ${bad ? `<path d="M104 50 L97 45 M104 78 L97 83 M104 64 H99" stroke="${INK}" stroke-width="1.2" fill="none"/>
      ${note('la languette ressort', 40, 104)}`
    : note('clic !', 108, 104, 'middle')}`);
  },

  klaxon: (bad) => svg(`
    ${steering(70, 70)}
    <circle cx="70" cy="70" r="18" fill="${DARK}" stroke="${INK}" stroke-width="1.4"/>
    <path d="M62 66 h6 l8 -6 v20 l-8 -6 h-6 Z" fill="${Y}" stroke="${INK}" stroke-width=".8"/>
    ${tag('APPUI', 10, 20)}
    <path d="M34 24 L53.9 51.4" stroke="${INK}" stroke-width="1.2" fill="none"/>${head(58, 57, 53.7)}
    ${bad ? `<text x="140" y="74" fill="${MUTE}" font-size="22" font-weight="800">…</text>`
    : `<path class="ic-wave" d="M128 52 q12 18 0 36 M142 42 q20 28 0 56 M156 32 q28 38 0 76" stroke="${INK}" stroke-width="1.8" fill="none"/>`}`),

  freins: (bad, u) => {
    const py = bad ? 98 : 58;
    return svg(`${ground(u, 108)}
    <rect x="40" y="104" width="132" height="4" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
    ${tag('PLANCHER', 172, 100, 'end')}
    <path d="M150 18 L60 32" stroke="${INK}" stroke-width=".8" stroke-dasharray="6 2 1.5 2" fill="none"/>
    <rect x="44" y="25" width="34" height="14" fill="none" stroke="${INK}" stroke-width=".8" stroke-dasharray="3 2" transform="rotate(-30 61 32)"/>
    <path d="M150 18 L60 ${py}" stroke="${INK}" stroke-width="6" fill="none"/>
    <path d="M150 18 L60 ${py}" stroke="${STEEL}" stroke-width="3.6" fill="none"/>
    <rect x="44" y="${py - 7}" width="34" height="14" fill="${DARK}" stroke="${INK}" stroke-width="1.3" transform="rotate(${bad ? -6 : -24} 61 ${py})"/>
    <circle cx="150" cy="18" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><circle cx="150" cy="18" r="1.4" fill="${INK}"/>
    <path d="M24 32 H36 M24 ${py} H36" stroke="${INK}" stroke-width=".7"/>
    <path d="M30 32 V${py - 5}" stroke="${INK}" stroke-width="1.1"/>${head(30, py, 90, 0.9)}
    ${tag('PÉDALE DE FREIN ENFONCÉE', 8, 12)}`);
  },

  direction: (bad) => {
    const a = bad ? 42 : 12, r = 54, cx = 80, cy = 68;
    const pt = (deg, rr) => { const t = (deg * Math.PI) / 180; return [(cx + rr * Math.cos(t)).toFixed(1), (cy + rr * Math.sin(t)).toFixed(1)]; };
    const [x1, y1] = pt(-90 - a, r), [x2, y2] = pt(-90 + a, r);
    const ext = (deg) => { const [ax, ay] = pt(deg, 50); const [bx, by] = pt(deg, 59); return `M${ax} ${ay} L${bx} ${by}`; };
    return svg(`
    ${steering(cx, cy)}
    <circle cx="${cx}" cy="${cy}" r="12" fill="${DARK}" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="${cx}" cy="24" r="5.5" fill="${Y}" stroke="${INK}" stroke-width="1.2"/>
    <path d="${ext(-90 - a)} ${ext(-90 + a)}" stroke="${INK}" stroke-width=".7" fill="none"/>
    <path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}" stroke="${INK}" stroke-width="1.1" fill="none"/>
    ${head(x2, y2, a, 0.85)}${head(x1, y1, -180 - a, 0.85)}
    ${note('jeu du volant', 134, 40)}${note('avant que les', 134, 52)}${note('roues tournent', 134, 64)}
    <rect x="142" y="80" width="18" height="30" fill="${TYRE}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M142 86 H160 M142 92 H160 M142 98 H160 M142 104 H160" stroke="#8a8f94" stroke-width=".9"/>
    <path d="M160 95 H174" stroke="${INK}" stroke-width="2"/><rect x="174" y="91" width="6" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>`);
  },

  hydraulique: (bad, u) => svg(`${ground(u)}
    <rect x="30" y="6" width="10" height="112" fill="${STEEL}" stroke="${INK}" stroke-width="1.3"/>
    <path d="M33.5 6 V118" stroke="${INK}" stroke-width=".6"/>
    <g ${bad ? 'class="ic-sink"' : ''}><rect x="40" y="42" width="6" height="34" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
      <rect x="46" y="70" width="64" height="5" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/>
      <rect x="54" y="44" width="44" height="26" fill="${PAPER}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M54 52.7 H98 M54 61.3 H98 M54 70 L98 44" stroke="${INK}" stroke-width=".6"/></g>
    <path d="M100 70 H134" stroke="${INK}" stroke-width=".8" stroke-dasharray="6 2 1.5 2"/>
    ${tag('REPÈRE', 104, 64)}
    <g transform="translate(150 56)"><rect x="-14" y="30" width="40" height="10" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
      <path d="M-8 30 V27 M8 30 V25 M20 30 V27" stroke="${INK}" stroke-width=".8"/>
      <rect x="-2" y="-8" width="5" height="38" fill="${STEEL}" stroke="${INK}" stroke-width="1.1"/><circle cx="0.5" cy="-10" r="6" fill="#c0392b" stroke="${INK}" stroke-width="1.2"/>
      ${note('levier au neutre', -18, 56)}</g>
    ${bad ? `<path d="M80 86 V94" stroke="${INK}" stroke-width="2"/>${head(80, 101, 90, 1.1)}` : ''}`),

  feux: (bad, u) => svg(`${ground(u)}
    <ellipse cx="34" cy="121" rx="14" ry="3" fill="#2e86ff" stroke="${INK}" stroke-width=".7"/>
    ${truck(52)}
    <rect x="102" y="21" width="10" height="3" fill="${INK}"/>
    <rect x="103" y="13" width="8" height="8" fill="#ff8c00" stroke="${INK}" stroke-width="1.1"/>
    <path class="ic-beam" d="M102 14 l-10 -8 M112 14 l10 -8 M107 11 v-8" stroke="${INK}" stroke-width="1.2"/>
    <rect x="42" y="72" width="10" height="12" fill="${DARK}" stroke="${INK}" stroke-width="1.1"/>
    <path d="M44 76 H50 M44 79 H50" stroke="${PAPER}" stroke-width=".7"/>
    ${tag('ALARME DE RECUL', 4, 54)}${lead(34, 56.5, 46, 72)}
    ${bad ? `<text x="20" y="84" fill="${MUTE}" font-size="16" font-weight="800">…</text>`
    : `<path class="ic-wave" d="M38 72 q-6 6 0 12 M30 68 q-10 10 0 20 M22 64 q-14 14 0 28" stroke="${INK}" stroke-width="1.6" fill="none"/>`}
    <rect x="160" y="6" width="36" height="18" fill="${INK}"/><text x="178" y="19" fill="${Y}" font-size="11" font-weight="800" text-anchor="middle">R</text>`),
};

export function inspectionArt(id, bad) {
  const f = ART[id];
  return f ? f(!!bad, `${id}-${bad ? 'd' : 'c'}`) : '';
}
