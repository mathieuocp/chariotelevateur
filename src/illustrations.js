// Illustrations (SVG intégré, animé en CSS) des rubriques de la section Sécurité.
// Une illustration par rubrique de THEORY, dans le même ordre (clé = titre de la rubrique).

const Y = '#f5b800', DK = '#2b2f35', GR = '#7d848c', LT = '#c9d3dd', CY = '#00e5ff', RD = '#e74c3c', GN = '#2ecc71', WD = '#b0814f';

// Chariot vu de côté, tourné vers la droite ; origine = sol, arrière du chariot.
// forkY : hauteur des fourches (px) ; load : boîte sur les fourches ; cls : classe du groupe des fourches.
function forklift({ forkY = 4, load = true, loadH = 22, tilt = 0, forkCls = '', loadColor = WD } = {}) {
  return `
    <circle cx="18" cy="-12" r="11" fill="#1d1f22"/><circle cx="18" cy="-12" r="4.5" fill="${Y}"/>
    <rect x="0" y="-46" width="22" height="32" rx="3" fill="#3a3f45"/>
    <rect x="18" y="-42" width="64" height="28" rx="3" fill="${Y}"/>
    <rect x="34" y="-58" width="13" height="16" rx="2" fill="${DK}"/>
    <path d="M30 -42 L30 -88 M76 -42 L72 -88 M26 -88 L78 -88" stroke="${Y}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="-14" r="14" fill="#1d1f22"/><circle cx="70" cy="-14" r="6" fill="${Y}"/>
    <rect x="84" y="-96" width="7" height="92" fill="${GR}"/>
    <g class="${forkCls}"><g transform="translate(0 ${-forkY}) rotate(${-tilt} 91 -4)">
      <rect x="90" y="-34" width="4" height="30" fill="${DK}"/>
      <rect x="90" y="-6" width="38" height="4" fill="${LT}"/>
      ${load ? `<rect x="96" y="${-6 - loadH}" width="30" height="${loadH}" rx="1.5" fill="${loadColor}" stroke="#7a5630"/>
` : ''}
    </g></g>`;
}

const svg = (body, label) => `<svg class="th-svg" viewBox="0 0 240 160" role="img" aria-label="${label}">${body}</svg>`;

export const THEORY_ILLUS = {
  'Cadre légal (Québec)': svg(`
    <text x="120" y="16" fill="${LT}" font-size="10" font-weight="700" text-anchor="middle">Ce que la loi exige</text>
    <!-- 1. formation : carte de cariste -->
    <g transform="translate(6 28)">
      <rect x="0" y="0" width="70" height="92" rx="6" fill="#26313e" stroke="${Y}" stroke-width="2"/>
      <rect x="10" y="14" width="50" height="34" rx="3" fill="#3b4652"/>
      <circle cx="24" cy="26" r="6" fill="${LT}"/><path d="M15 44 Q24 32 33 44" fill="${LT}"/>
      <path d="M38 24 h16 M38 31 h16 M38 38 h10" stroke="${LT}" stroke-width="2"/>
      <path class="th-draw" d="M22 66 l7 7 l16 -16" stroke="${GN}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="35" y="108" fill="${LT}" font-size="9" font-weight="700" text-anchor="middle">Formation</text>
      <text x="35" y="120" fill="${Y}" font-size="8" text-anchor="middle">RSST 256.3</text>
    </g>
    <!-- 2. ceinture : boucle qui se ferme -->
    <g transform="translate(85 28)">
      <rect x="0" y="0" width="70" height="92" rx="6" fill="#26313e" stroke="${Y}" stroke-width="2"/>
      <rect x="4" y="40" width="26" height="12" rx="2" fill="#ff7a00"/>
      <rect class="th-buckle" x="30" y="37" width="14" height="18" rx="3" fill="${GR}" stroke="${LT}"/>
      <rect x="44" y="40" width="22" height="12" rx="2" fill="#ff7a00"/>
      <text x="35" y="108" fill="${LT}" font-size="9" font-weight="700" text-anchor="middle">Ceinture</text>
      <text x="35" y="120" fill="${Y}" font-size="8" text-anchor="middle">RSST 256.1</text>
    </g>
    <!-- 3. norme : document CSA -->
    <g transform="translate(164 28)">
      <rect x="0" y="0" width="70" height="92" rx="6" fill="#26313e" stroke="${Y}" stroke-width="2"/>
      <path d="M20 14 h22 l10 10 v48 h-32 Z" fill="#e8e8e8"/><path d="M42 14 v10 h10" fill="#c9d3dd"/>
      <path d="M26 34 h20 M26 42 h20 M26 50 h20 M26 58 h14" stroke="#7d848c" stroke-width="2"/>
      <text x="35" y="108" fill="${LT}" font-size="9" font-weight="700" text-anchor="middle">Norme</text>
      <text x="35" y="120" fill="${Y}" font-size="8" text-anchor="middle">CSA B335</text>
    </g>`, 'Les trois exigences : formation du cariste, ceinture bouclée, norme CSA B335'),

  'Stabilité': svg(`
    <text x="4" y="12" fill="${LT}" font-size="8">Vue de dessus</text>
    <text x="4" y="24" fill="${GN}" font-size="9" font-weight="700">Triangle de</text><text x="4" y="35" fill="${GN}" font-size="9" font-weight="700">stabilité</text>
    <rect x="101" y="6" width="8" height="26" fill="${LT}"/><rect x="131" y="6" width="8" height="26" fill="${LT}"/>
    <text x="146" y="16" fill="${LT}" font-size="8">AVANT</text>
    <rect x="70" y="32" width="100" height="106" rx="10" fill="rgba(245,184,0,.08)" stroke="${Y}" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="60" y="38" width="14" height="24" rx="3" fill="#3a3f45" stroke="${LT}"/><rect x="166" y="38" width="14" height="24" rx="3" fill="#3a3f45" stroke="${LT}"/>
    <!-- sculptures des pneus avant qui défilent : le chariot roule -->
    <path class="th-tread" d="M67 40 V60 M173 40 V60" stroke="#9aa3ad" stroke-width="9" stroke-dasharray="2 3"/>
    <!-- essieu arrière : deux roues directrices sur un essieu qui pivote en son centre ; pour la stabilité,
         ce pivot est un seul point d'appui (3e sommet du triangle). Les deux roues braquent ensemble. -->
    <rect x="98" y="124" width="44" height="5" rx="2" fill="${GR}"/>
    <g class="th-steer"><rect x="88" y="116" width="12" height="20" rx="3" fill="#3a3f45" stroke="${LT}"/>
      <path class="th-tread" d="M94 118 V134" stroke="#9aa3ad" stroke-width="7" stroke-dasharray="2 3"/></g>
    <g class="th-steer"><rect x="140" y="116" width="12" height="20" rx="3" fill="#3a3f45" stroke="${LT}"/>
      <path class="th-tread" d="M146 118 V134" stroke="#9aa3ad" stroke-width="7" stroke-dasharray="2 3"/></g>
    <g class="th-turn">
      <path d="M44 134 Q42 108 24 96" stroke="${CY}" stroke-width="2.5" fill="none" marker-end="url(#th-turnarr)"/>
      <text x="4" y="144" fill="${CY}" font-size="8" font-weight="700">virage à</text><text x="4" y="153" fill="${CY}" font-size="8" font-weight="700">gauche</text>
    </g>
    <defs><marker id="th-turnarr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker></defs>
    <path d="M67 50 L173 50 L120 126 Z" fill="rgba(46,204,113,.16)" stroke="${GN}" stroke-width="2"/>
    <text x="40" y="76" fill="${LT}" font-size="7" text-anchor="middle">roue</text><text x="40" y="84" fill="${LT}" font-size="7" text-anchor="middle">avant</text>
    <circle cx="120" cy="126.5" r="4.5" fill="${GN}" stroke="${DK}" stroke-width="1.5"/>
    <text x="120" y="152" fill="${LT}" font-size="8" text-anchor="middle">pivot de l'essieu arrière (1 seul appui)</text>
    <g class="th-cg"><circle cx="0" cy="0" r="7" fill="${Y}" stroke="${DK}" stroke-width="2"/><path d="M-7 0 H7 M0 -7 V7" stroke="${DK}" stroke-width="2"/></g>
    <text x="184" y="90" fill="${Y}" font-size="8">centre de</text><text x="184" y="100" fill="${Y}" font-size="8">gravité</text>
    <g class="th-soft"><text x="184" y="118" fill="${GN}" font-size="8" font-weight="700">Conduite</text><text x="184" y="128" fill="${GN}" font-size="8" font-weight="700">douce en S :</text><text x="184" y="138" fill="${GN}" font-size="8" font-weight="700">stable</text></g>
    <g class="th-hard"><text x="184" y="118" fill="${RD}" font-size="8" font-weight="700">Virage</text><text x="184" y="128" fill="${RD}" font-size="8" font-weight="700">brusque :</text><text x="184" y="138" fill="${RD}" font-size="8" font-weight="700">il bascule</text></g>`, 'Triangle de stabilité et centre de gravité : petits mouvements en S, puis virage brusque'),

  'Centre de gravité et renversement': svg(`
    <line x1="0" y1="140" x2="240" y2="140" stroke="${GR}" stroke-width="2"/>
    <g transform="translate(40 140)">${forklift({ forkY: 6, forkCls: 'th-lift' })}
      <!-- position de départ du centre de gravité (estompée) et son déplacement : vers le haut ET vers l'avant -->
      <circle cx="60" cy="-46" r="5" fill="none" stroke="${Y}" stroke-width="1.5" stroke-dasharray="2 2" opacity=".7"/>
      <path d="M61 -50 L68 -61" stroke="${CY}" stroke-width="1.6" marker-end="url(#th-arr)"/>
      <g class="th-cgup"><circle cx="60" cy="-46" r="6" fill="${Y}" stroke="${DK}" stroke-width="2"/><path d="M54 -46 H66 M60 -52 V-40" stroke="${DK}" stroke-width="2"/></g>
    </g>
    <!-- essieu avant : limite de basculement vers l'avant (pointillé au-dessus de la roue avant) -->
    <path d="M110 150 V58" stroke="${RD}" stroke-width="1.5" stroke-dasharray="4 3" opacity=".85"/>
    <text x="110" y="157" fill="${RD}" font-size="7" text-anchor="middle">essieu avant</text>
    <path d="M18 128 V40" stroke="${CY}" stroke-width="2" marker-end="url(#th-arr)"/>
    <defs><marker id="th-arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker></defs>
    <text x="6" y="30" fill="${CY}" font-size="9">h ↑</text>
    <text x="150" y="14" fill="${LT}" font-size="8.5">Lever la charge :</text><text x="150" y="25" fill="${LT}" font-size="8.5">le centre de gravité</text><text x="150" y="36" fill="${LT}" font-size="8.5">monte et s'avance :</text><text x="150" y="48" fill="${RD}" font-size="8.5" font-weight="700">moins stable</text>`, 'Centre de gravité qui monte et avance vers l\'essieu avant quand on lève la charge'),

  'Quai de chargement et remorque': svg(`
    <rect x="0" y="96" width="92" height="64" fill="#4a525c"/>
    <text x="8" y="152" fill="${LT}" font-size="8">QUAI</text>
    <rect x="128" y="52" width="112" height="56" fill="#cfd4da" stroke="#9aa3ad"/>
    <text x="150" y="80" fill="${DK}" font-size="9" font-weight="700">REMORQUE</text>
    <line x1="92" y1="132" x2="240" y2="132" stroke="${GR}" stroke-width="2"/>
    <!-- remorque réelle : essieux tandem près de l'arrière (porte à ~1,5 m du premier essieu), cale du côté opposé au quai -->
    <rect x="146" y="108" width="50" height="6" fill="#5b6672"/>
    <circle cx="159" cy="120" r="11" fill="#2b2f35" stroke="${LT}" stroke-width="1.5"/><circle cx="159" cy="120" r="4" fill="${GR}"/>
    <circle cx="184" cy="120" r="11" fill="#2b2f35" stroke="${LT}" stroke-width="1.5"/><circle cx="184" cy="120" r="4" fill="${GR}"/>
    <path d="M195 131 L207 131 L195 121 Z" fill="${Y}" stroke="${DK}"/>
    <text x="203" y="146" fill="${Y}" font-size="7">cale</text>
    <rect x="128" y="108" width="8" height="18" fill="${GR}"/><path d="M128 112 h-10 v8 h10" stroke="${RD}" stroke-width="4" fill="none"/>
    <g class="th-leveler"><rect x="88" y="94" width="44" height="5" rx="1" fill="${GR}"/></g>
    <rect x="54" y="40" width="26" height="40" rx="3" fill="${DK}" stroke="${GR}"/>
    <circle class="th-dock-red" cx="67" cy="52" r="6" fill="${RD}"/><circle class="th-dock-green" cx="67" cy="68" r="6" fill="${GN}"/>
    <text x="4" y="22" fill="${LT}" font-size="9">Retenue engagée + voyant VERT,</text><text x="4" y="33" fill="${LT}" font-size="9">niveleur appuyé, puis entrer</text>`, 'Remorque retenue au quai, voyant vert et niveleur'),

  'Pentes et rampes': svg(`
    <path d="M0 150 L240 150 L240 74 Z" fill="#4a525c"/>
    <!-- le chariot reste tourné vers le haut de la pente (charge en amont) : il monte en avançant
         (flèche derrière lui, qui le pousse vers le haut), puis redescend en reculant (flèche devant,
         qui le pousse vers le bas) ; seule la flèche et la ligne de la phase en cours sont visibles -->
    <g class="th-climb">
      <g transform="translate(46 141) rotate(-17.6) scale(.72)">${forklift({ forkY: 4 })}</g>
      <path class="th-up" d="M4 140 l18 -6" stroke="${GN}" stroke-width="2.5" marker-end="url(#th-upm)"/>
      <path class="th-down" d="M178 80 l-18 6" stroke="${CY}" stroke-width="2.5" marker-end="url(#th-dnm)"/>
    </g>
    <defs>
      <marker id="th-upm" viewBox="0 0 8 8" markerWidth="5" markerHeight="5" refX="2" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${GN}"/></marker>
      <marker id="th-dnm" viewBox="0 0 8 8" markerWidth="5" markerHeight="5" refX="2" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${CY}"/></marker>
    </defs>
    <text x="4" y="16" fill="${Y}" font-size="10" font-weight="700">Charge toujours EN AMONT</text>
    <text class="th-up" x="4" y="30" fill="${GN}" font-size="9" font-weight="700">▲ Montée : marche avant</text>
    <text class="th-down" x="4" y="42" fill="${CY}" font-size="9" font-weight="700">▼ Descente : marche arrière</text>`, 'Chariot chargé qui monte une rampe, charge en amont'),

  'Charges longues, instables et accessoires': svg(`
    <text x="4" y="12" fill="${LT}" font-size="9" font-weight="700">Charge longue</text>
    <text x="4" y="23" fill="${LT}" font-size="7">vue de dessus</text>
    <rect x="112" y="24" width="10" height="30" fill="${GR}"/><rect x="112" y="112" width="10" height="30" fill="${GR}"/>
    <text x="117" y="152" fill="${LT}" font-size="7" text-anchor="middle">porte</text>
    <g class="th-swing">
      <rect x="20" y="66" width="44" height="34" rx="5" fill="${Y}"/>
      <rect x="64" y="70" width="22" height="5" fill="${LT}"/><rect x="64" y="91" width="22" height="5" fill="${LT}"/>
      <rect x="78" y="32" width="10" height="102" rx="2" fill="${WD}" stroke="#7a5630"/>
    </g>
    <!-- choc : les deux bouts de la poutre frappent les montants -->
    <g class="th-hit">
      <path d="M112 42 l-7 -8 l2 6 l-8 -1 l7 4 l-6 5 l8 -3 z M112 124 l-7 -8 l2 6 l-8 -1 l7 4 l-6 5 l8 -3 z" fill="${RD}"/>
      <text x="96" y="86" fill="${RD}" font-size="10" font-weight="800" text-anchor="end">CHOC</text>
    </g>
    <line x1="130" y1="4" x2="130" y2="156" stroke="${GR}" stroke-width="1" opacity=".4"/>
    <text x="140" y="12" fill="${LT}" font-size="9" font-weight="700">Charge instable</text>
    <line x1="132" y1="140" x2="236" y2="140" stroke="${GR}" stroke-width="2"/>
    <rect x="150" y="134" width="70" height="6" fill="${WD}"/>
    <g class="th-wobble">
      <rect x="154" y="112" width="28" height="22" fill="#c49a63" stroke="#7a5630"/><rect x="184" y="112" width="28" height="22" fill="#c49a63" stroke="#7a5630"/>
      <rect x="160" y="90" width="28" height="22" fill="#c49a63" stroke="#7a5630"/><rect x="186" y="90" width="26" height="22" fill="#c49a63" stroke="#7a5630"/>
      <rect x="168" y="68" width="30" height="22" fill="#c49a63" stroke="#7a5630"/>
    </g>
    <text x="140" y="56" fill="${RD}" font-size="8" font-weight="700">pas emballée : à refaire</text>`, 'Charge longue qui frappe les montants d\'une porte, et charge instable qui oscille'),

  'Propane et batteries': svg(`
    <g transform="translate(34 30)">
      <rect x="6" y="14" width="44" height="74" rx="18" fill="#c3c9d0" stroke="#3a3f45" stroke-width="2.5"/><path d="M8 34 h40 M8 70 h40" stroke="#8a929b" stroke-width="2"/><rect x="20" y="4" width="16" height="12" rx="2" fill="${GR}"/>
      <circle cx="28" cy="2" r="5" fill="${RD}"/>
      <text x="28" y="104" fill="${LT}" font-size="8" text-anchor="middle">Propane : aire</text><text x="28" y="114" fill="${LT}" font-size="8" text-anchor="middle">désignée, gants</text>
    </g>
    <g transform="translate(130 46)">
      <rect x="0" y="16" width="64" height="44" rx="4" fill="#2e86c1"/><rect x="10" y="8" width="10" height="8" fill="${GR}"/><rect x="44" y="8" width="10" height="8" fill="${GR}"/>
      <text x="16" y="44" fill="#fff" font-size="12" font-weight="700">+ −</text>
      <circle class="th-bubble" cx="22" cy="0" r="4" fill="none" stroke="${CY}"/><circle class="th-bubble b2" cx="44" cy="0" r="3" fill="none" stroke="${CY}"/>
      <text x="32" y="78" fill="${LT}" font-size="8" text-anchor="middle">Batterie : poste</text><text x="32" y="88" fill="${LT}" font-size="8" text-anchor="middle">ventilé (hydrogène)</text>
    </g>`, 'Bouteille de propane dans l\'aire prévue et batterie qui dégage de l\'hydrogène'),

  'Circulation et sécurité des personnes': svg(`
    <line x1="0" y1="140" x2="160" y2="140" stroke="${GR}" stroke-width="2"/>
    <path class="th-road" d="M0 146 H160" stroke="${Y}" stroke-width="3" stroke-dasharray="14 10"/>
    <g transform="translate(6 140) scale(.85)">${forklift({ forkY: 8, tilt: 6 })}
      <g class="th-horn"><path d="M84 -70 q8 8 0 16 M90 -74 q12 12 0 24" stroke="${CY}" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
      <path d="M140 -2 V-14" stroke="${CY}" stroke-width="1.5"/><text x="120" y="-20" fill="${CY}" font-size="9">10–15 cm</text>
    </g>
    <text x="4" y="16" fill="${LT}" font-size="9">Charge basse, inclinée</text><text x="4" y="27" fill="${LT}" font-size="9">vers l'arrière ; klaxon</text><text x="4" y="38" fill="${LT}" font-size="9">aux intersections</text>
    <line x1="160" y1="4" x2="160" y2="156" stroke="${GR}" stroke-width="1" opacity=".4"/>
    <!-- plateforme de travail posée sur les fourches, personne debout, harnais attaché au point d'ancrage -->
    <g transform="translate(170 22) scale(.9)">
      <rect x="0" y="0" width="5" height="104" fill="${GR}"/>
      <rect x="5" y="100" width="62" height="3" fill="${LT}"/>
      <!-- personne : jambes et bottes sur le plancher, corps avec harnais, bras au garde-corps, tête et casque -->
      <rect x="31" y="52" width="5" height="40" rx="1.5" fill="#2c4a7a"/><rect x="37" y="52" width="5" height="40" rx="1.5" fill="#2c4a7a"/>
      <rect x="30" y="90" width="7" height="4" rx="1" fill="#1d1f22"/><rect x="36" y="90" width="7" height="4" rx="1" fill="#1d1f22"/>
      <rect x="30" y="28" width="13" height="25" rx="3" fill="#ff7a00"/>
      <path d="M31 30 L42 50 M42 30 L31 50" stroke="#1d1f22" stroke-width="1.6"/>
      <path d="M31 31 L22 42 M42 31 L51 42" stroke="#ff7a00" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="36.5" cy="20" r="6" fill="#e0b98f"/><path d="M30 18 Q36.5 9 43 18 Z" fill="${Y}" stroke="#b08000"/>
      <!-- longe : du dos du harnais au point d'ancrage de la plateforme -->
      <path d="M42 30 Q56 26 60 38" stroke="${RD}" stroke-width="2" fill="none"/><circle cx="60" cy="40" r="2.5" fill="none" stroke="${RD}" stroke-width="1.5"/>
      <!-- plateforme : plancher, plinthe, montants, garde-corps et lisse intermédiaire -->
      <rect x="8" y="94" width="58" height="6" fill="${Y}"/>
      <rect x="8" y="86" width="58" height="8" fill="none" stroke="${Y}" stroke-width="2"/>
      <rect x="8" y="40" width="3" height="54" fill="${Y}"/><rect x="63" y="40" width="3" height="54" fill="${Y}"/>
      <rect x="8" y="40" width="58" height="3" fill="${Y}"/><rect x="8" y="63" width="58" height="2.5" fill="${Y}"/>
      <text x="34" y="116" fill="${LT}" font-size="8.5" text-anchor="middle">Plateforme</text><text x="34" y="126" fill="${LT}" font-size="8.5" text-anchor="middle">verrouillée</text><text x="34" y="138" fill="${RD}" font-size="8.5" font-weight="700" text-anchor="middle">harnais attaché</text><text x="34" y="148" fill="${RD}" font-size="8.5" font-weight="700" text-anchor="middle">à l'ancrage</text>
    </g>`, 'Chariot qui circule charge basse en klaxonnant, et personne levée dans une plateforme avec harnais'),
};
