// ---------------------------------------------------------------------------
// Types de plancher : adhérence des pneus pleins (mu), résistance au roulement et relief.
// Les pneus pleins (caoutchouc plein, sans air) se déforment très peu : la résistance au roulement est
// faible sur un béton lisse et suffit à retenir le chariot à l'arrêt ; elle augmente sur un sol inégal.
// mu : coefficient d'adhérence pneu / sol (freinage et virage limités à mu × g).
// h(x, z) : relief du sol en mètres (joints de carrelage, ondulations d'un béton usé).
// ---------------------------------------------------------------------------

export const FLOORS = {
  beton: {
    id: 'beton', label: 'Béton lissé', mu: 0.8, roll: 0.015, vib: 0,
    note: 'Sol de référence. L\'adhérence est bonne et le roulement est régulier.',
    h: () => 0,
  },
  epoxy: {
    id: 'epoxy', label: 'Époxy lustré et poussiéreux', mu: 0.3, roll: 0.012, vib: 0,
    note: 'Sur ce sol lisse, l\'adhérence diminue. Freinez plus tôt et plus progressivement. Tournez plus lentement.',
    h: () => 0,
  },
  carrelage: {
    id: 'carrelage', label: 'Carrelage à joints', mu: 0.6, roll: 0.018, vib: 0.006,
    note: 'Les joints du carrelage font vibrer le chariot et la charge. Réduisez la vitesse.',
    // joints tous les 60 cm : petite bosse régulière sous chaque roue
    h: (x, z) => 0.0012 * (Math.cos(2 * Math.PI * x / 0.6) + Math.cos(2 * Math.PI * z / 0.6)),
  },
  inegal: {
    id: 'inegal', label: 'Béton usé et inégal', mu: 0.7, roll: 0.03, vib: 0.01,
    note: 'Le sol inégal fait pencher le chariot d\'un côté à l\'autre : le chariot devient moins stable. Roulez lentement, avec la charge basse.',
    // ondulations et dénivelés de ± 2 cm : le chariot tangue et penche, ce qui déplace le centre de gravité
    h: (x, z) => 0.011 * Math.sin(0.9 * x + 0.4 * z) * Math.cos(0.7 * z - 0.3 * x)
      + 0.012 * Math.sin(2.1 * x + 1.6 * z + 1) + 0.006 * Math.sin(3.7 * z - 2.9 * x + 2),
  },
};

export const FLOOR_LIST = ['beton', 'epoxy', 'carrelage', 'inegal'];
