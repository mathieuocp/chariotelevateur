// Itinéraire du guidage au sol : recherche de chemin (A*) sur une grille de l'entrepôt.
// Le chemin passe dans les allées de circulation, jamais à travers un palettier, un mur ou une palette ;
// il garde une distance avec les obstacles (largeur du chariot) et traverse l'allée piétonne
// à angle droit, au plus court (coût élevé pour y circuler en long).
import { RACK, ZONES, DOCK } from './world.js';
import { distPointOBB } from './geom.js';

const CELL = 0.25;
const X0 = -30.2, X1 = 30.2, Z0 = -33, Z1 = 14.2;
const NX = Math.ceil((X1 - X0) / CELL), NZ = Math.ceil((Z1 - Z0) / CELL);
const CLEAR = 0.75;        // distance minimale entre l'axe du chemin et un obstacle (m)
const NEAR = 1.4;          // en deçà, le chemin coûte un peu plus : il reste au milieu des allées
const WALK_COST = 9;       // allée piétonne : 1 m dedans compte pour 9 m

const idx = (i, j) => j * NX + i;
const ci = (x) => Math.floor((x - X0) / CELL), cj = (z) => Math.floor((z - Z0) / CELL);
const cx = (i) => X0 + (i + 0.5) * CELL, cz = (j) => Z0 + (j + 0.5) * CELL;

// distance aux obstacles d'une liste, écrite dans dist (minimum), limitée à la zone utile autour de chaque obstacle
function stamp(dist, list) {
  for (const o of list) {
    const r = Math.hypot(o.obb.hx, o.obb.hz) + NEAR;
    const i0 = Math.max(0, ci(o.obb.cx - r)), i1 = Math.min(NX - 1, ci(o.obb.cx + r));
    const j0 = Math.max(0, cj(o.obb.cz - r)), j1 = Math.min(NZ - 1, cj(o.obb.cz + r));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = distPointOBB(o.obb, cx(i), cz(j));
      const k = idx(i, j);
      if (d < dist[k]) dist[k] = d;
    }
  }
}

export class Router {
  constructor(world) {
    this.world = world;
    this.base = null;
  }

  // obstacles fixes (murs, colonnes, palettiers entiers, camion, plateforme…) : calculés une fois
  baseGrid() {
    if (this.base) return this.base;
    const dist = new Float32Array(NX * NZ).fill(99);
    const fixed = this.world.staticObstacles.filter((o) => o.y0 < 2.3);
    // rangées de palettier : volume plein (on ne passe pas entre les montants)
    for (const r of Object.values(RACK.rows)) {
      const z0 = Math.min(r.zFront, r.zBack), z1 = Math.max(r.zFront, r.zBack);
      const hx = RACK.bays * RACK.bayW / 2, hz = (z1 - z0) / 2;
      fixed.push({ obb: { cx: RACK.x0 + hx, cz: (z0 + z1) / 2, hx, hz, h: 0 } });
    }
    stamp(dist, fixed);
    const walk = new Uint8Array(NX * NZ);
    const w = ZONES.walkway;
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const x = cx(i), z = cz(j);
      if (x >= w.minX && x <= w.maxX && z >= w.minZ && z <= w.maxZ) walk[idx(i, j)] = 1;
    }
    this.base = { dist, walk };
    return this.base;
  }

  // grille de l'instant : obstacles fixes + palettes (sauf exclude) + remorque ; dehors = bloqué
  grid(exclude) {
    const B = this.baseGrid();
    const dist = B.dist.slice();
    const W = this.world;
    const pals = [];
    for (const p of W.pallets) {
      if (p.carried || p.falling || exclude.includes(p)) continue;
      if (p.baseY > 2.2) continue;
      pals.push({ obb: p.fallen && p.fallBox ? { cx: (p.fallBox.minX + p.fallBox.maxX) / 2, cz: (p.fallBox.minZ + p.fallBox.maxZ) / 2, hx: (p.fallBox.maxX - p.fallBox.minX) / 2, hz: (p.fallBox.maxZ - p.fallBox.minZ) / 2, h: 0 } : p.obb() });
    }
    stamp(dist, pals);
    stamp(dist, W.trailerObstacles ? W.trailerObstacles().filter((o) => o.y0 < 2.3) : []);
    // derrière le mur du quai : seulement l'intérieur de la remorque (sinon : la cour, 1,25 m plus bas)
    for (let j = 0; j < NZ; j++) {
      const z = cz(j);
      if (z >= DOCK.wallZ) continue;
      for (let i = 0; i < NX; i++) if (!(W.inTrailer && W.inTrailer(cx(i), z))) dist[idx(i, j)] = 0;
    }
    return { dist, walk: B.walk };
  }

  // cellule libre la plus proche (le chariot ou la destination peuvent être près d'un obstacle)
  nearestFree(G, i, j, clear) {
    for (let r = 0; r < 16; r++) {
      let best = -1, bd = 1e9;
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= NX || b >= NZ) continue;
        if (G.dist[idx(a, b)] < clear) continue;
        const d = di * di + dj * dj;
        if (d < bd) { bd = d; best = idx(a, b); }
      }
      if (best >= 0) return best;
    }
    return -1;
  }

  // Chemin de (sx, sz) à (gx, gz) : liste de points [x, z] lissée, ou null
  plan(sx, sz, gx, gz, exclude = []) {
    const G = this.grid(exclude);
    for (const clear of [CLEAR, 0.55]) {
      const s = this.nearestFree(G, ci(sx), cj(sz), clear), g = this.nearestFree(G, ci(gx), cj(gz), clear);
      if (s < 0 || g < 0) continue;
      const path = this.astar(G, s, g, clear);
      if (path) {
        const pts = this.smooth(G, path.map((k) => [cx(k % NX), cz(Math.floor(k / NX))]), clear);
        pts[0] = [sx, sz];
        pts[pts.length - 1] = [gx, gz];
        return pts;
      }
    }
    return null;
  }

  astar(G, s, g, clear) {
    const n = NX * NZ;
    const gs = this.gs || (this.gs = new Float32Array(n));
    const from = this.from || (this.from = new Int32Array(n));
    const shut = this.shut || (this.shut = new Uint8Array(n));
    gs.fill(Infinity); shut.fill(0);
    const gi = g % NX, gj = Math.floor(g / NX);
    const h = (k) => Math.hypot((k % NX) - gi, Math.floor(k / NX) - gj) * CELL;
    // tas binaire (clé = f)
    const heap = [], fk = [];
    const push = (k, f) => { heap.push(k); fk.push(f); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (fk[p] <= fk[c]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; [fk[p], fk[c]] = [fk[c], fk[p]]; c = p; } };
    const pop = () => { const top = heap[0]; const lk = heap.pop(), lf = fk.pop(); if (heap.length) { heap[0] = lk; fk[0] = lf; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < heap.length && fk[l] < fk[m]) m = l; if (r < heap.length && fk[r] < fk[m]) m = r; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; [fk[m], fk[c]] = [fk[c], fk[m]]; c = m; } } return top; };
    gs[s] = 0; from[s] = -1; push(s, h(s));
    const D8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
    let it = 0;
    while (heap.length && it++ < 120000) {
      const k = pop();
      if (shut[k]) continue;
      if (k === g) {
        const out = [];
        for (let c = g; c >= 0; c = from[c]) out.push(c);
        return out.reverse();
      }
      shut[k] = 1;
      const i = k % NX, j = Math.floor(k / NX);
      for (const [di, dj, len] of D8) {
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= NX || b >= NZ) continue;
        const q = idx(a, b);
        if (shut[q] || G.dist[q] < clear) continue;
        if (di && dj && (G.dist[idx(a, j)] < clear || G.dist[idx(i, b)] < clear)) continue;   // pas de coin coupé
        const d = G.dist[q];
        const w = (G.walk[q] ? WALK_COST : 1) * (d < NEAR ? 1 + (NEAR - d) * 1.2 : 1);
        const ng = gs[k] + len * CELL * w;
        if (ng < gs[q]) { gs[q] = ng; from[q] = k; push(q, ng + h(q)); }
      }
    }
    return null;
  }

  // Raccourcit le chemin en ligne droite quand c'est possible (sans s'approcher des obstacles
  // ni circuler davantage dans l'allée piétonne), puis arrondit les angles.
  smooth(G, pts, clear) {
    const cost = (a, b) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / (CELL * 0.5)));
      let walk = 0;
      for (let t = 0; t <= n; t++) {
        const x = a[0] + (b[0] - a[0]) * t / n, z = a[1] + (b[1] - a[1]) * t / n;
        const i = ci(x), j = cj(z);
        if (i < 0 || j < 0 || i >= NX || j >= NZ) return null;
        const k = idx(i, j);
        if (G.dist[k] < clear) return null;
        if (G.walk[k]) walk += L / n;
      }
      return walk;
    };
    const walkOf = (a, b) => { let w = 0; for (let k = a; k < b; k++) w += cost(pts[k], pts[k + 1]) || 0; return w; };
    const out = [pts[0]];
    let i = 0;
    while (i < pts.length - 1) {
      let j = pts.length - 1;
      for (; j > i + 1; j--) {
        const w = cost(pts[i], pts[j]);
        if (w !== null && w <= walkOf(i, j) + 0.05) break;
      }
      out.push(pts[j]);
      i = j;
    }
    // coins arrondis (Chaikin, 2 passes), extrémités conservées
    let P = out;
    for (let pass = 0; pass < 2; pass++) {
      if (P.length < 3) break;
      const Q = [P[0]];
      for (let k = 0; k < P.length - 1; k++) {
        const a = P[k], b = P[k + 1];
        if (k > 0) Q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
        if (k < P.length - 2) Q.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      Q.push(P[P.length - 1]);
      P = Q;
    }
    return P;
  }
}
