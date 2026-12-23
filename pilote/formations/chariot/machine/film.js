// Film et images du module, rendus par outils/rendre.mjs (jamais chargés par le participant).
import { creerScene, placer, THREE } from './scene.js';
import { suivre, VOIE_Z, DEBUT_VIRAGE_X } from './trajet.js';

const PAS = 1 / 120;
const bon = (fl) => suivre(fl, fl.x < -18 ? 2.4 : 1.1);
const brusque = (fl) => (fl.x < DEBUT_VIRAGE_X - 0.6
  ? suivre(fl, 4)
  : { throttle: 0.6, steer: -1, brake: 0, lift: 0, tilt: 0, analogSteer: true, analogLift: true });

// Au bord de la voie, devant le chariot : le regard le suit
const FACE = (fl) => ({ pos: [-5.0, 3.3, -5.8], vers: [Math.max(-17.5, Math.min(-11.6, fl.x + 0.9)), 0.8, fl.z * 0.6], angle: 40 });
const DERRIERE = (fl) => {
  const s = Math.sin(fl.h), c = Math.cos(fl.h);
  return { pos: [fl.x - s * 6 - c * 1.2, 3.3, fl.z - c * 6 + s * 1.2], vers: [fl.x + s * 2.6, 0.8, fl.z + c * 2.6], angle: 48 };
};

// Trois passages : le bon geste, le risque, le bon geste.
const PASSAGES = [
  { duree: 9.6, depart: -21.4, vitesse: 2.4, conduite: bon, camera: FACE, suivi: true },
  { duree: 6.2, depart: -22, vitesse: 3.2, conduite: brusque, camera: FACE, suivi: true },
  { duree: 8.8, depart: -21, vitesse: 2.4, conduite: bon, camera: DERRIERE, suivi: true },
];
export const DUREE = PASSAGES.reduce((s, p) => s + p.duree, 0);

// Images fixes : pose du chariot, caméra et points du sol à projeter pour les repères.
const VUES = {
  fiche: {
    sansPlafond: true,
    pose: { x: -16.9, z: VOIE_Z, h: Math.PI / 2 }, pos: [-6.6, 6.8, -7.8], vers: [-13.7, 0.2, 0.4], angle: 47,
    points: { ligne: [[-15.2, VOIE_Z], [-13.1, VOIE_Z]],
      virage: [[-13.1, VOIE_Z], [-12.2, -0.92], [-11.2, -0.45], [-10.5, 0.4], [-10.2, 1.5], [-10.2, 3.6]], r1: [[-13.9, -2.1]], r2: [[-10.0, -1.3]] },
  },
  approche: { pose: { x: -16.4, z: VOIE_Z, h: Math.PI / 2 }, pos: [-22.2, 3.4, 0.4], vers: [-12.4, 0.5, 0.0], angle: 52,
    points: { virage: [[-13.6, VOIE_Z], [-12.8, VOIE_Z], [-11.4, -0.5], [-10.5, 0.4], [-10.2, 1.6], [-10.2, 4.2]] } },
  endroit: {
    sansPlafond: true,
    pose: { x: -19.4, z: VOIE_Z, h: Math.PI / 2 }, pos: [-6.0, 10.2, -9.4], vers: [-14.4, 0, 0.9], angle: 47,
    points: { trajet: [[-17.6, VOIE_Z], [-13.0, VOIE_Z], [-12.0, -0.88], [-11.1, -0.35], [-10.5, 0.5], [-10.2, 1.6], [-10.2, 5.8]],
      A: [[-15.4, VOIE_Z]], B: [[-11.1, -0.35]], C: [[-10.2, 4.0]] },
  },
};

export function ouvrir(canvas) {
  const s = creerScene(canvas, { ratio: 1 });
  const { rendu, scene, camera, monde, chariot } = s;
  let passage = -1, fait = 0, reste = 0;
  const cam = { pos: new THREE.Vector3(), vers: new THREE.Vector3() };

  const cadrer = (c, amorti = 1) => {
    cam.pos.lerp(new THREE.Vector3(...c.pos), amorti);
    cam.vers.lerp(new THREE.Vector3(...c.vers), amorti);
    camera.position.copy(cam.pos);
    camera.fov = c.angle;
    camera.updateProjectionMatrix();
    camera.lookAt(cam.vers);
  };
  const taille = (l, h) => { rendu.setSize(l, h, false); camera.aspect = l / h; camera.updateProjectionMatrix(); };

  return {
    s, taille, duree: DUREE, passages: PASSAGES.map((p) => p.duree),
    // à appeler dans l'ordre du temps : la physique avance à pas fixe
    image(t) {
      let debut = 0, n = 0;
      while (n < PASSAGES.length - 1 && t >= debut + PASSAGES[n].duree - 1e-6) debut += PASSAGES[n++].duree;
      const p = PASSAGES[n];
      const nouveau = n !== passage;
      if (nouveau) {
        passage = n; fait = 0; reste = 0;
        for (const m of monde.ceilingMats) m.visible = true;
        placer(chariot, { x: p.depart, z: VOIE_Z, h: Math.PI / 2 }, p.vitesse);
        chariot.demoPhys = true;
      }
      const avant = fait;
      reste += (t - debut) - fait; fait = t - debut;
      while (reste >= PAS) { chariot.update(PAS, p.conduite(chariot), monde); reste -= PAS; }
      monde.update(Math.max(0, fait - avant), chariot);
      cadrer(p.camera(chariot), nouveau || !p.suivi ? 1 : 1 - Math.exp(-3.5 * (fait - avant)));
      rendu.render(scene, camera);
      return { t, x: chariot.x, z: chariot.z, v: chariot.v, lift: chariot.liftRatio, roulis: chariot.roll };
    },
    vue(id) {
      const v = VUES[id];
      passage = -1;
      placer(chariot, v.pose);
      for (const m of monde.ceilingMats) m.visible = !v.sansPlafond;   // vue plongeante : les poutres cachent le sol
      cadrer(v);
      rendu.render(scene, camera);
      camera.updateMatrixWorld();
      const points = {};
      for (const [k, liste] of Object.entries(v.points)) {
        points[k] = liste.map(([x, z]) => {
          const q = new THREE.Vector3(x, 0, z).project(camera);
          return [Math.round((q.x + 1) * 600), Math.round((1 - q.y) * 450)];
        });
      }
      return points;
    },
    vues: Object.keys(VUES),
  };
}
window.Film = { ouvrir };
