// Capacité nominale du chariot selon la hauteur des fourches (plaque de capacité).
// Module sans dépendance : utilisable par les démonstrations et par l'outil de narration (Node).
export function capacityAt(forkY) {
  return forkY <= 3.0 ? 2000 : 1200;
}
