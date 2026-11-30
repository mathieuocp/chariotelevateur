/*
  ===========================================================================
  VERSION DE RECHANGE — le micrologiciel principal est celui de l'ESP32-S3
  (dossier pupitre_chariot). Utiliser celui-ci seulement si l'école préfère
  une carte Arduino Leonardo (logique 5 V : capteurs alimentés en 5 V).

  Pupitre de commande — Simulateur de chariot élévateur
  Micrologiciel pour Arduino Leonardo (ATmega32U4) — aussi compatible
  Arduino Micro (même microcontrôleur, mêmes broches).
  ⚠ Le « Pro Micro » ne convient PAS : ses broches A4, A5 et D10-D13 ne
  sont pas toutes accessibles.

  Le pupitre est vu par l'ordinateur comme une MANETTE USB (HID) :
  aucun pilote à installer. Le simulateur (navigateur web) le lit avec
  l'API Gamepad et le reconnaît automatiquement.

  Bibliothèque requise (Gestionnaire de bibliothèques de l'IDE Arduino) :
    « Joystick » de Matthew Heironimus — ArduinoJoystickLibrary, v2.1.1
    https://github.com/MHeironimus/ArduinoJoystickLibrary
    (si elle n'apparaît pas dans le gestionnaire : Croquis > Inclure une
     bibliothèque > Ajouter la bibliothèque .ZIP, avec le ZIP du dépôt)

  Carte à choisir dans l'IDE : « Arduino Leonardo ».

  ---------------------------------------------------------------------------
  CORRESPONDANCE (doit correspondre au « Préréglage du micrologiciel fourni »
  du simulateur ; sinon, utiliser « Assigner » dans Commandes et réglages)

    Axes (0 à 1023)                 Broche   Capteur
    0  X   Volant                   A0       potentiomètre 10 tours 10 kΩ
    1  Y   Pédale d'accélérateur    A1       capteur à effet Hall SS49E + aimant
    2  Z   Pédale de frein          A2       capteur à effet Hall SS49E + aimant
    3  Rx  Pédale d'approche lente  A3       capteur à effet Hall SS49E + aimant
    4  Ry  Levier de levée          A4       capteur à effet Hall SS49E + aimant
    5  Rz  Levier d'inclinaison     A5       capteur à effet Hall SS49E + aimant
    (Le sens et la plage de chaque axe se règlent par la calibration dans le
     simulateur : pas besoin de modifier ce code si un capteur est inversé.)

    Boutons (actif = contact fermé vers GND)
    0  Inverseur marche AVANT       D0
    1  Inverseur marche ARRIÈRE     D1
    2  Klaxon                       D2
    3  Frein de stationnement serré D3
    4  Ceinture bouclée             D5
    5  Clé de contact sur MARCHE    D6
    6  Regarder derrière            D7
    7  Caméra                       D8
    8  Mode précis                  D9
    9  Pause / menu                 D10
    10 Navigation haut  \
    11 Navigation bas    |
    12 Navigation gauche |  6 boutons sur UNE entrée analogique
    13 Navigation droite |  (échelle de résistances) : A6 = broche D4
    14 Valider (OK)      |
    15 Retour           /

    D13 : DEL témoin (intégrée à la carte) — clignote lentement = OK
    D11, D12 (A11) : libres (ex. : levier auxiliaire sur A11)
  ---------------------------------------------------------------------------
  Mettre DEBUG à 1 pour afficher les valeurs dans le Moniteur série
  (115200 bauds) pendant la mise au point.
  ===========================================================================
*/

#include <Joystick.h>

#define DEBUG 0

// ---------------------------------------------------------------- Broches
const uint8_t AXIS_PINS[6] = { A0, A1, A2, A3, A4, A5 };
const uint8_t BUTTON_PINS[10] = { 0, 1, 2, 3, 5, 6, 7, 8, 9, 10 };
const uint8_t NAV_PIN = A6;        // = broche numérique D4 sur Leonardo / Micro
const uint8_t LED_PIN = 13;

const uint8_t NB_AXES = 6;
const uint8_t NB_DIRECT_BUTTONS = 10;
const uint8_t NAV_FIRST_BUTTON = 10; // boutons 10 à 15
const uint8_t NB_BUTTONS = 16;

// ---------------------------------------------------------------- Réglages
const uint8_t OVERSAMPLE = 4;          // lectures moyennées par axe
const float SMOOTHING = 0.30f;         // filtre (0 = très lisse, 1 = brut)
const uint8_t HYSTERESIS = 2;          // variation minimale avant envoi
const uint8_t DEBOUNCE_MS = 10;        // anti-rebond des contacts
const uint16_t LOOP_US = 4000;         // 250 lectures par seconde
const uint16_t KEEPALIVE_MS = 50;      // renvoi périodique de l'état

// Échelle de résistances de navigation (voir cahier des charges, §6.4) :
// tirage 10 kΩ vers 5 V ; chaque bouton relie l'entrée à GND via :
//   Valider 0 Ω, Haut 1 kΩ, Bas 2,2 kΩ, Gauche 3,9 kΩ, Droite 6,8 kΩ, Retour 15 kΩ
// Valeurs théoriques (0-1023) : 0, 93, 184, 287, 414, 614, aucun = 1023.
// Seuils = milieux entre deux valeurs voisines.
const uint16_t NAV_THRESHOLDS[6] = { 46, 138, 235, 350, 514, 818 };
const uint8_t NAV_ORDER[6] = { 14, 10, 11, 12, 13, 15 }; // OK, haut, bas, gauche, droite, retour

// 16 boutons, 0 chapeau, axes X Y Z Rx Ry Rz, aucun axe « simulation »
Joystick_ Joystick(JOYSTICK_DEFAULT_REPORT_ID, JOYSTICK_TYPE_JOYSTICK,
                   NB_BUTTONS, 0,
                   true, true, true, true, true, true,
                   false, false, false, false, false);

// ---------------------------------------------------------------- État
float axisFiltered[NB_AXES];
int axisSent[NB_AXES];

bool btnStable[NB_BUTTONS];
bool btnLast[NB_BUTTONS];
unsigned long btnChangedAt[NB_BUTTONS];

unsigned long lastLoopUs = 0;
unsigned long lastSendMs = 0;
bool dirty = true;

// ---------------------------------------------------------------- Outils
int readAveraged(uint8_t pin) {
  long sum = 0;
  for (uint8_t i = 0; i < OVERSAMPLE; i++) sum += analogRead(pin);
  return (int)(sum / OVERSAMPLE);
}

void setAxis(uint8_t i, int v) {
  switch (i) {
    case 0: Joystick.setXAxis(v); break;
    case 1: Joystick.setYAxis(v); break;
    case 2: Joystick.setZAxis(v); break;
    case 3: Joystick.setRxAxis(v); break;
    case 4: Joystick.setRyAxis(v); break;
    case 5: Joystick.setRzAxis(v); break;
  }
}

// Retourne le numéro de bouton de navigation enfoncé, ou -1
int8_t readNav() {
  int v = readAveraged(NAV_PIN);
  for (uint8_t i = 0; i < 6; i++) {
    if (v < NAV_THRESHOLDS[i]) return NAV_ORDER[i];
  }
  return -1;
}

// Anti-rebond : l'état n'est accepté que s'il reste identique DEBOUNCE_MS
void debounce(uint8_t i, bool raw, unsigned long now) {
  if (raw != btnLast[i]) {
    btnLast[i] = raw;
    btnChangedAt[i] = now;
  } else if (raw != btnStable[i] && now - btnChangedAt[i] >= DEBOUNCE_MS) {
    btnStable[i] = raw;
    Joystick.setButton(i, raw ? 1 : 0);
    dirty = true;
  }
}

// ---------------------------------------------------------------- Programme
void setup() {
  for (uint8_t i = 0; i < NB_DIRECT_BUTTONS; i++) pinMode(BUTTON_PINS[i], INPUT_PULLUP);
  pinMode(NAV_PIN, INPUT);       // tirage externe 10 kΩ (pas de pull-up interne)
  pinMode(LED_PIN, OUTPUT);

  Joystick.setXAxisRange(0, 1023);
  Joystick.setYAxisRange(0, 1023);
  Joystick.setZAxisRange(0, 1023);
  Joystick.setRxAxisRange(0, 1023);
  Joystick.setRyAxisRange(0, 1023);
  Joystick.setRzAxisRange(0, 1023);
  Joystick.begin(false);         // envoi manuel (sendState) pour limiter le trafic USB

  for (uint8_t i = 0; i < NB_AXES; i++) {
    int v = readAveraged(AXIS_PINS[i]);
    axisFiltered[i] = v;
    axisSent[i] = v;
    setAxis(i, v);
  }
  for (uint8_t i = 0; i < NB_BUTTONS; i++) { btnStable[i] = false; btnLast[i] = false; btnChangedAt[i] = 0; }

#if DEBUG
  Serial.begin(115200);
#endif
  // 3 clignotements rapides au démarrage
  for (uint8_t i = 0; i < 3; i++) { digitalWrite(LED_PIN, HIGH); delay(80); digitalWrite(LED_PIN, LOW); delay(80); }
}

void loop() {
  unsigned long nowUs = micros();
  if (nowUs - lastLoopUs < LOOP_US) return;
  lastLoopUs = nowUs;
  unsigned long now = millis();

  // Axes : moyenne + filtre + hystérésis
  for (uint8_t i = 0; i < NB_AXES; i++) {
    int raw = readAveraged(AXIS_PINS[i]);
    axisFiltered[i] += SMOOTHING * (raw - axisFiltered[i]);
    int v = (int)(axisFiltered[i] + 0.5f);
    if (abs(v - axisSent[i]) >= HYSTERESIS || (v == 0 && axisSent[i] != 0) || (v == 1023 && axisSent[i] != 1023)) {
      axisSent[i] = v;
      setAxis(i, v);
      dirty = true;
    }
  }

  // Boutons directs (actifs à l'état bas grâce au pull-up interne)
  for (uint8_t i = 0; i < NB_DIRECT_BUTTONS; i++) {
    debounce(i, digitalRead(BUTTON_PINS[i]) == LOW, now);
  }

  // Boutons de navigation (échelle de résistances)
  int8_t nav = readNav();
  for (uint8_t b = NAV_FIRST_BUTTON; b < NB_BUTTONS; b++) debounce(b, nav == (int8_t)b, now);

  if (dirty || now - lastSendMs >= KEEPALIVE_MS) {
    Joystick.sendState();
    lastSendMs = now;
    dirty = false;
  }

  // DEL témoin : clignotement lent = fonctionnement normal
  digitalWrite(LED_PIN, (now / 500) % 2);

#if DEBUG
  static unsigned long lastPrint = 0;
  if (now - lastPrint > 200) {
    lastPrint = now;
    Serial.print(F("Axes:"));
    for (uint8_t i = 0; i < NB_AXES; i++) { Serial.print(' '); Serial.print(axisSent[i]); }
    Serial.print(F("  Nav(A6):")); Serial.print(analogRead(NAV_PIN));
    Serial.print(F("  Boutons:"));
    for (uint8_t i = 0; i < NB_BUTTONS; i++) Serial.print(btnStable[i] ? '1' : '0');
    Serial.println();
  }
#endif
}
