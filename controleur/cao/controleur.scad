// =====================================================================
//  Contrôleur de table imprimé en 3D — simulateur de chariot élévateur
//  Modèle paramétrique OpenSCAD, version 0.1 (avant-projet)
//
//  Repère : X vers la droite de l'élève, Y en s'éloignant de l'élève
//  (Y = 0 : bord avant, côté élève), Z vers le haut (Z = 0 : la table).
//  Unités : millimètres.
//
//  Usage :
//    openscad -D 'piece="assemblage"' controleur.scad      (vue d'ensemble)
//    openscad -D 'piece="couvercle_droit"' -o x.stl controleur.scad
//  Liste des pièces : voir le module « choisir() » en bas du fichier.
//
//  Les composants achetés (boutons, potentiomètre, ESP32…) sont modélisés
//  par leur ENCOMBREMENT (gabarit) : ils servent à vérifier les
//  collisions (outil verifier.py), pas à être imprimés.
//  ⚠ Cotes des composants = valeurs typiques de fiches techniques :
//    les mesurer sur les pièces reçues avant d'imprimer (cahier § 7).
// =====================================================================

piece = "assemblage";
$fn = 48;
e = 0.01;

// ---------------------------------------------------------------------
// 1. Boîtier (console)
// ---------------------------------------------------------------------
L     = 400;   // largeur totale (2 moitiés de 200)
D     = 190;   // profondeur
H0    = 55;    // hauteur du dessous du couvercle, à l'avant
H1    = 95;    // hauteur du dessous du couvercle, à l'arrière
JX    = 200;   // plan de jonction des deux moitiés
tw    = 3;     // épaisseur des parois
tf    = 3;     // épaisseur du fond
tc    = 3;     // épaisseur du couvercle (plage du pot. Bourns : 2,46 à 3,81)
A     = atan((H1 - H0) / D);   // pente du couvercle (≈ 11,9°)
function P(y) = H0 + y * tan(A);   // Z du dessous du couvercle au-dessus de y

// ---------------------------------------------------------------------
// 2. Gabarits des composants (valeurs typiques — à confirmer)
// ---------------------------------------------------------------------
// Bouton-poussoir 16 mm (NO)       trou 16,2 ; collerette Ø19 ; 30 mm sous panneau
B16_trou = 16.2;  B16_tete = [19, 4];  B16_corps = [22, 30];
// Bouton-poussoir 22 mm (klaxon)   trou 22,3 ; tête Ø30 ; bloc contact 45 mm
B22_trou = 22.3;  B22_tete = [30, 10]; B22_corps = [32, 45];
// Interrupteur à clé 19 mm         trou 19,2 ; tête Ø24 ; 45 mm sous panneau
CLE_trou = 19.2;  CLE_tete = [24, 6];  CLE_corps = [26, 45];
// Mini-inverseur ON-OFF-ON (type MTS-123) trou 6,2 ; corps 13 × 8 × 10 + cosses 8
INV_trou = 6.2;   INV_corps = [13, 8, 18];
// Porte-DEL 5 mm métallique        trou 8 ; 15 mm sous panneau
DEL_trou = 8;     DEL_corps = [10, 15];
// Potentiomètre 10 tours Bourns 3590S-2-103L
POT_corps = [22.3, 20.6];  POT_douille = [9.5, 7.9];  POT_axe = [6.35, 22.2];
POT_trou  = 10.4;  POT_ergot_r = 7.42;   // trou d'ergot anti-rotation à R 7,42
// Roulement 608ZZ
R608 = [22, 8, 7];
// Embrayage à friction imprimé (2 moyeux + joint torique) Ø16 × 24
EMB = [16, 24];
// ESP32-S3-DevKitC-1 : circuit 62,74 × 25,4 (plan Espressif) ; AUCUN trou de fixation
ESP = [25.4, 62.74, 1.6];
// Carte d'extension à borniers (« terminal adapter ») — gabarit 56 × 72,
// 4 trous M3 à 50 × 66 (⚠ à relever sur la carte achetée)
BKO = [56, 72];  BKO_trous = [50, 66];  BKO_haut = 30;  BKO_entretoise = 6;
// Capteur Hall SS49E (TO-92S) 4,1 × 3,0 × 1,6
HALL = [4.1, 1.6, 3.0];
// Aimant néodyme 10 × 3
AIM = [10, 3];
// Microrupteur Omron SS-5GL : 19,8 × 6,4 × 10,2 ; 2 trous Ø2,35 à 9,5
MICRO = [19.8, 6.4, 10.2];  MICRO_trous = [2.35, 9.5];
// Prise USB-B de panneau (rallonge vers USB-C) : gabarit 40 × 16 × 30
USB = [40, 30, 16];
// Prise RJ45 de panneau (pédalier) : gabarit 26 × 30 × 22
RJ = [26, 30, 22];

// ---------------------------------------------------------------------
// 3. Implantation (vue de dessus, coordonnées X, Y en mm)
// ---------------------------------------------------------------------
// Moitié gauche : direction
POS_INV   = [ 30, 130];   // inverseur AV / N / AR (basculer vers l'avant = AV)
POS_KLAX  = [ 25,  48];   // klaxon 22 mm rouge
POS_CLE   = [170, 155];   // clé de contact
POS_RJ45_X = 60;          // prise du pédalier (paroi arrière)
// Moitié droite : hydraulique et tableau de bord
POS_NAV = [ [250,100], [250,40], [220,70], [280,70], [250,70], [222,22] ];
//          haut       bas       gauche    droite    valider   retour
POS_TDB = [ [215,160], [245,160], [275,160], [305,160] ];
//          arrière     caméra     précis     pause
POS_DEL = [330, 172];
LEV_X   = [305, 340, 375];  // rouge (levée), bleu (inclinaison), vert (positionneur)
LEV_Y   = 100;              // pivot des leviers (vue de dessus)
LEV_Z   = 30;               // hauteur de l'axe des leviers
LEV_ANG = 20;               // débattement ± (degrés)
POS_USB_X = 300;            // prise USB (paroi arrière)
POS_BKO = [214, 100];       // coin avant gauche de la carte d'extension
POS_ECH = [214, 10];        // plaque de l'échelle de résistances (70 × 20)

// Colonne de direction
COL_O    = [100, 125, tf + 16];  // origine (arrière du potentiomètre)
COL_INCL = 35;                   // inclinaison de l'axe / verticale (vers l'élève)
COL_D    = 40;                   // Ø extérieur du tube
VOL_D    = 120;                  // Ø du volant
VOL_S    = 116;                  // position du moyeu le long de l'axe
// Positions le long de l'axe (s = 0 : arrière du potentiomètre)
S_PLAQ = 20.6;  S_EMB = 30;  S_R1 = 60;  S_R2 = 96;  S_HAUT = 106;

// ---------------------------------------------------------------------
// Outils de placement
// ---------------------------------------------------------------------
module sur_couvercle(p) {           // repère local : z = 0 sous le couvercle
  translate([0, 0, H0]) rotate([A, 0, 0]) translate([p[0], p[1] / cos(A), 0]) children();
}
module sur_axe_colonne(s) {
  translate(COL_O) rotate([COL_INCL, 0, 0]) translate([0, 0, s]) children();
}
module demi_espace_sous_couvercle() {
  translate([-50, -50, 0]) translate([0, 0, H0]) rotate([A, 0, 0]) translate([0, 0, -500]) cube([L + 100, D * 2, 500]);
}

// ---------------------------------------------------------------------
// 4. Gabarits placés (encombrement des composants achetés)
// ---------------------------------------------------------------------
module g_bouton(trou, tete, corps) {
  translate([0, 0, tc + 0.1]) cylinder(d = tete[0], h = tete[1]);
  translate([0, 0, -e]) cylinder(d = trou - 0.4, h = tc + 2 * e);
  translate([0, 0, -corps[1] - 0.1]) cylinder(d = corps[0], h = corps[1]);
}
module g_inverseur() {
  translate([0, 0, tc + 0.1]) cylinder(d = 6, h = 9);     // douille + levier
  translate([0, 0, -e]) cylinder(d = INV_trou - 0.4, h = tc + 2 * e);
  translate([-INV_corps[0] / 2, -INV_corps[1] / 2, -INV_corps[2] - 0.1]) cube(INV_corps);
}
module gabarits_couvercle_gauche() {
  sur_couvercle(POS_INV)  g_inverseur();
  sur_couvercle(POS_KLAX) g_bouton(B22_trou, B22_tete, B22_corps);
  sur_couvercle(POS_CLE)  g_bouton(CLE_trou, CLE_tete, CLE_corps);
}
module gabarits_couvercle_droit() {
  for (p = POS_NAV) sur_couvercle(p) g_bouton(B16_trou, B16_tete, B16_corps);
  for (p = POS_TDB) sur_couvercle(p) g_bouton(B16_trou, B16_tete, B16_corps);
  sur_couvercle(POS_DEL) g_bouton(DEL_trou, [10, 3], DEL_corps);
}
module g_potentiometre() {
  sur_axe_colonne(0) {
    translate([0, 0, -8]) cylinder(d = 12, h = 8);         // cosses + connecteur
    cylinder(d = POT_corps[0], h = POT_corps[1]);
    translate([0, 0, POT_corps[1]]) cylinder(d = POT_douille[0], h = POT_douille[1]);
    translate([0, 0, POT_corps[1] + POT_douille[1]]) cylinder(d = POT_axe[0], h = POT_axe[1] - POT_douille[1]);
  }
}
module g_meca_colonne() {          // embrayage, roulements
  sur_axe_colonne(S_EMB) cylinder(d = EMB[0], h = EMB[1]);
  sur_axe_colonne(S_R1 + 0.1) cylinder(d = R608[0], h = R608[2]);
  sur_axe_colonne(S_R2 + 0.1) cylinder(d = R608[0], h = R608[2]);
}
module g_breakout() {
  translate([POS_BKO[0], POS_BKO[1], tf]) {
    translate([0, 0, BKO_entretoise + 0.2]) cube([BKO[0], BKO[1], BKO_haut]);
  }
}
module g_echelle() { translate([POS_ECH[0], POS_ECH[1], tf + 4.2]) cube([70, 20, 12]); }
module g_usb()  { translate([POS_USB_X - USB[0] / 2, D - tw - USB[1] - 0.2, tf + 12]) cube(USB); }
module g_rj45() { translate([POS_RJ45_X - RJ[0] / 2, D - tw - RJ[1] - 0.2, tf + 10]) cube(RJ); }
module g_levier_ensemble(i, ang = 0) {   // levier + pommeau + aimant (encombrement)
  translate([LEV_X[i], LEV_Y, LEV_Z]) rotate([ang, 0, 0]) {
    translate([-5, -6, -20]) cube([10, 12, 20 + 75]);
    translate([0, 0, 75 + 30]) sphere(d = 30);
  }
}
module g_hall_leviers() {
  for (i = [0:2]) translate([LEV_X[i] + 5 + 1.5 + 0.05, LEV_Y - HALL[0] / 2, LEV_Z - 10 - HALL[2] / 2]) cube([HALL[1], HALL[0], HALL[2]]);
}

// ---------------------------------------------------------------------
// 5. Pièces imprimées
// ---------------------------------------------------------------------
// 5.1 Bac (fond + parois) d'une moitié
module bac(x0, x1) {
  difference() {
    intersection() {
      union() {
        translate([x0, 0, 0]) cube([x1 - x0, D, tf]);
        difference() {
          translate([x0, 0, 0]) cube([x1 - x0, D, H1 + 10]);
          translate([x0 + tw, tw, -1]) cube([x1 - x0 - 2 * tw, D - 2 * tw, H1 + 20]);
        }
        // bossages des vis du couvercle (inserts M3 à chaud)
        for (x = [x0 + tw + 4, x1 - tw - 4], y = [tw + 4, D - tw - 4])
          translate([x, y, 0]) cylinder(d = 9, h = H1 + 10);
      }
      demi_espace_sous_couvercle();
    }
    // trous des inserts M3 (Ø4,0 × 6)
    for (x = [x0 + tw + 4, x1 - tw - 4], y = [tw + 4, D - tw - 4])
      translate([x, y, P(y) - 6]) cylinder(d = 4.0, h = 10);
    // passage de fils entre les deux moitiés
    translate([JX - tw - 1, 90, tf + 8]) cube([2 * tw + 2, 40, 25]);
    // boulons d'assemblage M4 (×3) dans la paroi de jonction
    for (y = [30, 160], z = [20]) translate([JX - 10, y, z]) rotate([0, 90, 0]) cylinder(d = 4.4, h = 20);
    translate([JX - 10, 95, 45]) rotate([0, 90, 0]) cylinder(d = 4.4, h = 20);
    // patins antidérapants Ø12 × 1
    for (x = [x0 + 15, x1 - 15], y = [15, D - 15]) translate([x, y, -e]) cylinder(d = 12.5, h = 1);
    // fentes de serre-joint (fixation à la table) à l'avant
    translate([(x0 + x1) / 2 - 15, -1, -e]) cube([30, 20, 1.6]);
  }
}
module bac_gauche() {
  difference() {
    union() {
      bac(0, JX);
      support_microrupteur_frein();
    }
    // découpe de la prise RJ45 (21 × 17) — paroi arrière
    translate([POS_RJ45_X - 10.5, D - tw - 1, tf + 10 + 2.5]) cube([21, tw + 2, 17]);
    // lumière de la came du frein à main (paroi gauche)
    translate([-1, 100, 28]) cube([tw + 2, 20, 8]);
    // trou du pivot du frein à main M5
    translate([-1, 110, 45]) rotate([0, 90, 0]) cylinder(d = 5.3, h = tw + 2);
    for (p = COL_VIS) translate([p[0], p[1], -1]) { cylinder(d = 3.4, h = tf + 2); cylinder(d1 = 6.6, d2 = 3.4, h = 1.8); }  // vis FHC M3 par-dessous
  }
}
module bac_droit() {
  difference() {
    union() {
      bac(JX, L);
      // bossages de la carte d'extension (inserts M3)
      translate([POS_BKO[0], POS_BKO[1], 0])
        for (i = [0, 1], j = [0, 1])
          translate([(BKO[0] - BKO_trous[0]) / 2 + i * BKO_trous[0], (BKO[1] - BKO_trous[1]) / 2 + j * BKO_trous[1], 0])
            difference() { cylinder(d = 7, h = tf + BKO_entretoise); translate([0, 0, 2]) cylinder(d = 4.0, h = 20); }
      // bossages de la plaque de l'échelle
      for (x = [POS_ECH[0] + 4, POS_ECH[0] + 66]) translate([x, POS_ECH[1] + 10, 0])
        difference() { cylinder(d = 7, h = tf + 4); translate([0, 0, 2]) cylinder(d = 2.5, h = 20); }
      // patte de la boucle de ceinture (paroi droite, extérieur)
      translate([L, 30, tf]) difference() {
        cube([6, 40, 40]);
        translate([-1, 20, 22]) rotate([0, 90, 0]) cylinder(d = 11.5, h = 10);   // boulon 7/16 po
      }
    }
    for (p = BER_VIS) translate([p[0], p[1], -1]) { cylinder(d = 3.4, h = tf + 2); cylinder(d1 = 6.6, d2 = 3.4, h = 1.8); }  // vis FHC M3 du berceau
    // découpe USB-B de panneau (⚠ selon la pièce achetée)
    translate([POS_USB_X - 6, D - tw - 1, tf + 12 + 2.5]) cube([12, tw + 2, 11]);
    for (s = [-1, 1]) translate([POS_USB_X + s * 15, D - tw - 1, tf + 12 + 8]) rotate([-90, 0, 0]) cylinder(d = 3.4, h = tw + 2);
  }
}

// 5.2 Couvercles (imprimés à plat : épaisseur exacte de 3 mm)
module couvercle(x0, x1) {
  Dv = D / cos(A);
  difference() {
    translate([x0, 0, 0]) cube([x1 - x0, Dv, tc]);
    for (x = [x0 + tw + 4, x1 - tw - 4], y = [tw + 4, D - tw - 4])
      translate([x, y / cos(A), -1]) { cylinder(d = 3.4, h = tc + 2); translate([0, 0, tc + 1 - 1.8]) cylinder(d1 = 3.4, d2 = 6.4, h = 1.8 + e); }
  }
}
module en_local(p) { translate([p[0], p[1] / cos(A), 0]) children(); }
module couvercle_gauche_local() {
  difference() {
    couvercle(0, JX);
    en_local(POS_INV)  { translate([0, 0, -1]) cylinder(d = INV_trou, h = 10); translate([0, 6, -1]) cylinder(d = 2.2, h = 2); } // + ergot
    en_local(POS_KLAX) translate([0, 0, -1]) cylinder(d = B22_trou, h = 10);
    en_local(POS_CLE)  translate([0, 0, -1]) cylinder(d = CLE_trou, h = 10);
    // ouverture elliptique de la colonne (calculée dans le repère monde)
    translate([0, 0, 0]) rotate([-A, 0, 0]) translate([0, 0, -H0]) colonne_enveloppe(2);
  }
}
module couvercle_droit_local() {
  difference() {
    couvercle(JX, L);
    for (p = POS_NAV) en_local(p) translate([0, 0, -1]) cylinder(d = B16_trou, h = 10);
    for (p = POS_TDB) en_local(p) translate([0, 0, -1]) cylinder(d = B16_trou, h = 10);
    en_local(POS_DEL) translate([0, 0, -1]) cylinder(d = DEL_trou, h = 10);
    // lumières des leviers : 15 × 62 mm, décalées de 3 mm vers l'arrière (pente du couvercle)
    for (x = LEV_X) en_local([x, LEV_Y + 3]) translate([-7.5, -31, -1]) cube([15, 62, 10]);
  }
}
module couvercle_gauche() { translate([0, 0, H0]) rotate([A, 0, 0]) couvercle_gauche_local(); }
module couvercle_droit()  { translate([0, 0, H0]) rotate([A, 0, 0]) couvercle_droit_local(); }

// 5.3 Colonne de direction (tube imprimé debout, axe incliné de 35°)
//  De bas en haut : logement du potentiomètre, plaque de 3 mm (écrou du pot),
//  chambre de l'embrayage (fenêtre d'accès), 2 roulements 608 séparés par une
//  entretoise imprimée, chapeau vissé (3 vis M3 dans inserts).
//  PAS de butée mécanique : l'embrayage patine quand le potentiomètre arrive
//  en butée (comme la direction hydrostatique d'un vrai chariot).
COL_VIS = [[COL_O[0] - 29, COL_O[1] - 20], [COL_O[0] + 29, COL_O[1] - 20], [COL_O[0] - 29, COL_O[1] + 32], [COL_O[0] + 29, COL_O[1] + 32]];
module colonne_enveloppe(jeu = 0) { sur_axe_colonne(-14) cylinder(d = COL_D + 2 * jeu, h = S_HAUT + 14); }
module colonne_volume_interieur() {   // alésages (ce qui est retiré du tube)
  sur_axe_colonne(-40) cylinder(d = POT_corps[0] + 1.2, h = S_PLAQ + 40);          // logement du potentiomètre (ouvert en bas)
  sur_axe_colonne(S_PLAQ - e) cylinder(d = POT_trou, h = 3 + 2 * e);                // trou de la douille
  sur_axe_colonne(S_PLAQ - e) translate([POT_ergot_r, 0, 0]) cylinder(d = 2.6, h = 3 + 2 * e); // ergot
  sur_axe_colonne(S_PLAQ + 3) cylinder(d = 20, h = S_R1 - S_PLAQ - 3 + e);          // chambre de l'embrayage
  sur_axe_colonne(S_R1) cylinder(d = R608[0] + 0.15, h = S_HAUT - S_R1 + 1);        // roulements + entretoise
  sur_axe_colonne(S_EMB) translate([0, -8, 0]) cube([30, 16, 18]);                  // fenêtre (vis de pression M3)
  for (a = [90, 210, 330]) sur_axe_colonne(S_HAUT - 6) rotate([0, 0, a]) translate([15.5, 0, 0]) cylinder(d = 4.0, h = 7); // inserts du chapeau
}
module colonne() {
  difference() {
    union() {
      colonne_enveloppe();
      // bride de fixation au fond : 70 × 64 × 6, 4 vis M3 par-dessous
      translate([COL_O[0] - 35, COL_O[1] - 26, tf]) cube([70, 64, 6]);
    }
    colonne_volume_interieur();
    translate([-100, -100, -100]) cube([400, 400, 100 + tf]);   // arasée au fond
    for (p = COL_VIS) translate([p[0], p[1], tf - 1]) cylinder(d = 4.0, h = 7);   // inserts M3
    translate([COL_O[0] - 5, COL_O[1], tf - 1]) cube([10, 40, 8]);               // sortie du câble du potentiomètre
  }
}
module entretoise_roulements() { difference() { cylinder(d = 21.8, h = S_R2 - S_R1 - R608[2] - 0.2); translate([0, 0, -1]) cylinder(d = 12, h = 50); } }
module chapeau_colonne() {
  difference() {
    cylinder(d = COL_D, h = 4);
    translate([0, 0, -1]) cylinder(d = 12, h = 6);
    for (a = [90, 210, 330]) rotate([0, 0, a]) translate([15.5, 0, -1]) cylinder(d = 3.4, h = 6);
  }
}
module embrayage_moyeu_pot() {   // sur l'axe 1/4 po du pot ; porte le joint torique
  difference() {
    union() { cylinder(d = 16, h = 10); cylinder(d = 11, h = 20); }
    translate([0, 0, -1]) cylinder(d = 6.45, h = 30);
    translate([0, 0, 5]) rotate([0, 90, 0]) cylinder(d = 2.5, h = 10);         // vis de pression M3 (taraudée)
    translate([0, 0, 15]) rotate_extrude() translate([5.5, 0]) circle(d = 1.9); // gorge du joint torique 8 × 1,5
  }
}
module embrayage_coupe_tige() {  // sur la tige M8 ; coiffe le moyeu (friction sur le joint)
  difference() {
    cylinder(d = 16, h = 14);
    translate([0, 0, -1]) cylinder(d = 11.3, h = 11);                            // reçoit le joint
    translate([0, 0, -1]) cylinder(d = 8.3, h = 20);
    translate([0, 0, 10.5]) cylinder(d = 13.3 / cos(30), h = 7, $fn = 6);         // écrou M8 prisonnier
  }
}

// 5.4 Volant Ø120 (moyeu : écrou M8 prisonnier) et pommeau
module volant() {
  difference() {
    union() {
      rotate_extrude($fn = 96) translate([VOL_D / 2 - 7, 0]) circle(d = 14);
      cylinder(d = 30, h = 16);
      for (a = [0, 120, 240]) rotate([0, 0, a]) translate([0, -5, 3]) cube([VOL_D / 2 - 8, 10, 8]);
    }
    translate([0, 0, -1]) cylinder(d = 8.4, h = 20);
    translate([0, 0, 9]) cylinder(d = 13.3 / cos(30), h = 8, $fn = 6);     // écrou M8 prisonnier
    translate([VOL_D / 2 - 7, 0, -10]) cylinder(d = 5.3, h = 30);           // pommeau (vis M5)
  }
}
module volant_place() { sur_axe_colonne(VOL_S) volant(); }

// 5.5 Leviers, berceau et barrette des capteurs Hall
module levier() {    // repère : pivot à l'origine, levier vertical
  difference() {
    union() {
      translate([-5, -6, -20]) cube([10, 12, 20 + 75]);
      rotate([0, 90, 0]) cylinder(d = 16, h = 10, center = true);
    }
    rotate([0, 90, 0]) cylinder(d = 5.3, h = 20, center = true);            // axe M5
    translate([0, 0, 75 - 20]) cylinder(d = 8, h = 21);                      // tige filetée M8 (pommeau), collée
    translate([5 - 3 + e, 0, -10]) rotate([0, 90, 0]) cylinder(d = 10.2, h = 3);   // aimant 10 × 3
    for (s = [-1, 1]) translate([0, s * 6, -16]) rotate([s * 90, 0, 0]) translate([0, 0, -e]) cylinder(d = 6.4, h = 3);   // appuis des ressorts
  }
}
BER_VIS = [[LEV_X[0] - 8, LEV_Y - 19], [LEV_X[2] + 8, LEV_Y - 19], [LEV_X[0] - 8, LEV_Y + 19], [LEV_X[2] + 8, LEV_Y + 19]];
module berceau_leviers() {
  x0 = LEV_X[0] - 13;  x1 = LEV_X[2] + 13;
  difference() {
    union() {
      translate([x0, LEV_Y - 24, tf]) cube([x1 - x0, 48, 6]);                       // semelle (inserts M3 dessous)
      for (x = [x0, x1 - 4]) translate([x, LEV_Y - 15, tf]) cube([4, 30, LEV_Z + 8 - tf]);   // joues
      for (s = [-1, 1]) translate([x0, LEV_Y + s * 21 - 3, tf]) cube([x1 - x0, 6, 16]);       // butées des ressorts
      for (i = [0:2]) translate([LEV_X[i] + 5 + 1.5, LEV_Y - 8, tf]) cube([5, 16, 24]);           // ailettes des capteurs
    }
    translate([x0 - 1, LEV_Y, LEV_Z]) rotate([0, 90, 0]) cylinder(d = 5.3, h = x1 - x0 + 2);
    for (i = [0:2]) translate([LEV_X[i] + 5 + 1.5 - e, LEV_Y - HALL[0] / 2 - 0.1, LEV_Z - 10 - HALL[2] / 2 - 0.1]) cube([HALL[1] + 0.3, HALL[0] + 0.2, HALL[2] + 0.2 + 20]); // poche Hall
    for (i = [0:2], s = [-1, 1]) translate([LEV_X[i], LEV_Y + s * 18, LEV_Z - 16]) rotate([s * 90, 0, 0]) cylinder(d = 6.4, h = 6, center = true); // logements des ressorts
    for (p = BER_VIS) translate([p[0], p[1], tf - 1]) cylinder(d = 4.0, h = 7);   // inserts M3 (vis FHC par-dessous le fond)
  }
}
module leviers_places(ang = 0) { for (i = [0:2]) translate([LEV_X[i], LEV_Y, LEV_Z]) rotate([ang, 0, 0]) levier(); }

// 5.6 Support du microrupteur du frein à main (intérieur, paroi gauche)
module support_microrupteur_frein() {
  translate([tw, 96, tf]) difference() {
    cube([8, 28, 22]);
    for (s = [-1, 1]) translate([-1, 14 + s * MICRO_trous[1] / 2, 17]) rotate([0, 90, 0]) cylinder(d = 1.9, h = 10);  // vis M2 autotaraudeuses
  }
}
module g_microrupteur_frein() { translate([tw + 8.2, 110 - MICRO[0] / 2, tf + 12]) cube([MICRO[1], MICRO[0], MICRO[2]]); }

// 5.7 Pédalier (module séparé, 200 × 190) — avant-projet
PED_X = [35, 100, 165];  // approche lente, frein, accélérateur
module pedalier_bac() {
  difference() {
    union() {
      cube([200, 190, 4]);
      difference() { cube([200, 190, 30]); translate([3, 3, -1]) cube([194, 184, 40]); }
      for (x = PED_X, sgn = [-1, 1]) translate([x + sgn * 30 - 2, 10, 0]) cube([4, 20, 24]);   // paliers des pédales
      for (x = PED_X) translate([x - 6, 48, 0]) cube([12, 8, 12]);   // poteaux des capteurs Hall
    }
    translate([-1, 20, 15]) rotate([0, 90, 0]) cylinder(d = 6.4, h = 202);   // axe M6 commun
    for (x = PED_X) translate([x - HALL[0] / 2 - 0.1, 50, 12 - HALL[1] - 0.2]) cube([HALL[0] + 0.2, HALL[2] + 0.2, HALL[1] + 0.3]);
    translate([100 - 10.5, 186, 6]) cube([21, 6, 17]);   // prise RJ45
  }
}
module pedale() {   // repère : axe à l'origine ; pédale au repos à 20°
  rotate([20, 0, 0]) difference() {
    union() {
      translate([-27.5, 0, -4]) cube([55, 155, 6]);
      rotate([0, 90, 0]) cylinder(d = 14, h = 55, center = true);
      for (x = [-20, 0, 20]) translate([x - 2, 0, -14]) cube([4, 140, 12]);   // nervures
    }
    rotate([0, 90, 0]) cylinder(d = 6.4, h = 60, center = true);
    translate([0, 32, -14 - e]) cylinder(d = 10.2, h = 3.1);                      // aimant (dessous)
  }
}

// 5.8 Éprouvette de perçage (à imprimer EN PREMIER, 30 min) : vérifie avec les
//     vraies pièces chaque trou du couvercle, le logement des roulements,
//     les poches Hall et aimant et les trous des inserts.
module eprouvette() {
  difference() {
    union() {
      cube([150, 60, tc]);
      translate([130, 45, 0]) cylinder(d = 28, h = 10);                      // logement 608
      translate([112, 45, 0]) cylinder(d = 9, h = 8);                        // bossage d'insert M3
      translate([95, 38, 0]) cube([8, 14, 8]);                               // poche Hall
    }
    translate([15, 15, -1]) cylinder(d = B22_trou, h = 10);
    translate([42, 15, -1]) cylinder(d = CLE_trou, h = 10);
    translate([66, 15, -1]) cylinder(d = B16_trou, h = 10);
    translate([86, 15, -1]) cylinder(d = DEL_trou, h = 10);
    translate([100, 15, -1]) { cylinder(d = INV_trou, h = 10); translate([0, 6, 0]) cylinder(d = 2.2, h = 10); }
    translate([122, 15, -1]) { cylinder(d = POT_trou, h = 10); translate([POT_ergot_r, 0, 0]) cylinder(d = 2.6, h = 10); }
    translate([15, 45, -1]) { cube([21, 17, 10], center = true); }          // RJ45
    translate([45, 45, tc - 3.1 + e]) cylinder(d = 10.2, h = 3.1);           // aimant
    translate([70, 45, -1]) cube([15, 20, 10], center = true);               // lumière de levier (largeur)
    translate([130, 45, 3]) cylinder(d = R608[0] + 0.15, h = 10);
    translate([130, 45, -1]) cylinder(d = 16, h = 10);
    translate([112, 45, 2]) cylinder(d = 4.0, h = 10);
    translate([99 - 0.95, 45 - 2.15, 8 - 3.2 + e]) cube([1.9, 4.3, 3.2]);
  }
}

// ---------------------------------------------------------------------
// 6. Ensembles utilisés par l'outil de vérification
// ---------------------------------------------------------------------
module structure_gauche() { bac_gauche(); couvercle_gauche(); colonne(); }
module structure_droite() { bac_droit(); couvercle_droit(); berceau_leviers(); }
// Liste des gabarits (un par ligne : nom, puis module)
module gabarit(n) {
  if (n == "inverseur")        sur_couvercle(POS_INV) g_inverseur();
  if (n == "klaxon")           sur_couvercle(POS_KLAX) g_bouton(B22_trou, B22_tete, B22_corps);
  if (n == "cle")              sur_couvercle(POS_CLE) g_bouton(CLE_trou, CLE_tete, CLE_corps);
  if (n == "rj45")             g_rj45();
  if (n == "microrupteur_frein") g_microrupteur_frein();
  if (n == "potentiometre")    g_potentiometre();
  if (n == "meca_colonne")     g_meca_colonne();
  if (n == "volant")           volant_place();
  for (k = [0:5]) if (n == str("nav", k)) sur_couvercle(POS_NAV[k]) g_bouton(B16_trou, B16_tete, B16_corps);
  for (k = [0:3]) if (n == str("tdb", k)) sur_couvercle(POS_TDB[k]) g_bouton(B16_trou, B16_tete, B16_corps);
  if (n == "del")              sur_couvercle(POS_DEL) g_bouton(DEL_trou, [10, 3], DEL_corps);
  if (n == "breakout_esp32")   g_breakout();
  if (n == "echelle")          g_echelle();
  if (n == "usb")              g_usb();
  for (k = [0:2]) if (n == str("levier", k, "_avant"))   g_levier_ensemble(k,  LEV_ANG);
  for (k = [0:2]) if (n == str("levier", k, "_arriere")) g_levier_ensemble(k, -LEV_ANG);
  if (n == "hall_leviers")     g_hall_leviers();
}

// ---------------------------------------------------------------------
// 7. Sélection
// ---------------------------------------------------------------------
module assemblage() {
  color("gold", 0.95) bac_gauche();
  color("gold", 0.95) bac_droit();
  color("dimgray", 0.9) couvercle_gauche();
  color("dimgray", 0.9) couvercle_droit();
  color("goldenrod") colonne();
  color("black") volant_place();
  color("silver") berceau_leviers();
  color("red")   translate([LEV_X[0], LEV_Y, LEV_Z]) levier();
  color("blue")  translate([LEV_X[1], LEV_Y, LEV_Z]) levier();
  color("green") translate([LEV_X[2], LEV_Y, LEV_Z]) levier();
  for (i = [0:2]) color(["red", "blue", "green"][i]) translate([LEV_X[i], LEV_Y, LEV_Z + 75 + 15]) sphere(d = 28);
  color("red") sur_couvercle(POS_KLAX) translate([0, 0, tc]) cylinder(d = 30, h = 10);
  color("black") sur_couvercle(POS_CLE) translate([0, 0, tc]) cylinder(d = 24, h = 6);
  color("silver") sur_couvercle(POS_INV) translate([0, 0, tc]) cylinder(d = 4, h = 12);
  for (p = POS_NAV) color("white") sur_couvercle(p) translate([0, 0, tc]) cylinder(d = 19, h = 4);
  for (p = POS_TDB) color("orange") sur_couvercle(p) translate([0, 0, tc]) cylinder(d = 19, h = 4);
  color("lime") sur_couvercle(POS_DEL) translate([0, 0, tc]) sphere(d = 6);
}
module interieur() {   // bacs + électronique, sans couvercles
  color("gold", 0.6) bac_gauche();
  color("gold", 0.6) bac_droit();
  color("goldenrod") colonne();
  color("silver") berceau_leviers();
  leviers_places();
  color("seagreen") g_breakout();
  color("seagreen") g_echelle();
  color("royalblue") g_usb();
  color("royalblue") g_rj45();
  color("tomato") g_potentiometre();
  color("tomato") g_meca_colonne();
  color("tomato") g_microrupteur_frein();
  color("slategray") gabarits_couvercle_gauche();
  color("slategray") gabarits_couvercle_droit();
}

module choisir_piece(piece) {
  if (piece == "assemblage")       assemblage();
  if (piece == "interieur")        interieur();
  if (piece == "bac_gauche")       bac_gauche();
  if (piece == "bac_droit")        bac_droit();
  if (piece == "couvercle_gauche") couvercle_gauche_local();
  if (piece == "couvercle_droit")  couvercle_droit_local();
  if (piece == "colonne")          colonne();
  if (piece == "volant")           volant();
  if (piece == "chapeau_colonne")  chapeau_colonne();
  if (piece == "entretoise_roulements") entretoise_roulements();
  if (piece == "embrayage_moyeu_pot")   embrayage_moyeu_pot();
  if (piece == "embrayage_coupe_tige")  rotate([180, 0, 0]) embrayage_coupe_tige();
  if (piece == "levier")           rotate([0, 90, 0]) levier();
  if (piece == "berceau_leviers")  berceau_leviers();
  if (piece == "pedalier_bac")     pedalier_bac();
  if (piece == "eprouvette")       eprouvette();
  if (piece == "pedale")           pedale();
  if (piece == "pedalier")         { pedalier_bac(); for (x = PED_X) translate([x, 20, 15]) pedale(); }
  if (piece == "structure_gauche") structure_gauche();
  if (piece == "structure_droite") structure_droite();
  if (len(piece) > 8 && substr8(piece) == "gabarit:") gabarit(fin(piece));
}
function substr8(s) = str(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7]);
function fin(s, i = 8, acc = "") = i >= len(s) ? acc : fin(s, i + 1, str(acc, s[i]));
choisir_piece(piece);
