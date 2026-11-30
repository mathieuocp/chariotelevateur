/*
  ===========================================================================
  Pupitre de commande — Simulateur de chariot élévateur
  Micrologiciel pour ESP32-S3 (carte Espressif ESP32-S3-DevKitC-1)

  Le pupitre est vu par l'ordinateur comme une MANETTE USB (HID) grâce à
  l'USB natif de l'ESP32-S3 : aucun pilote à installer. Le simulateur
  (navigateur web) le lit avec l'API Gamepad et le reconnaît tout seul.

  ⚠ Il faut un ESP32-S3 (ou S2). L'ESP32 « classique » (ESP32-WROOM-32,
    DevKit V1…) n'a pas d'USB natif : il ne peut pas être une manette USB.

  ---------------------------------------------------------------------------
  INSTALLATION (IDE Arduino 2.x)
  1. Fichier > Préférences > URL de gestionnaire de cartes supplémentaires :
       https://espressif.github.io/arduino-esp32/package_esp32_index.json
  2. Outils > Carte > Gestionnaire de cartes : installer « esp32 » par
     Espressif Systems, version 3.0 ou plus récente.
  3. Outils > Carte : « ESP32S3 Dev Module », puis dans le menu Outils :
       USB Mode         : USB-OTG (TinyUSB)        <-- OBLIGATOIRE
       USB CDC On Boot  : Enabled  (pour le Moniteur série en mode DEBUG)
       Upload Mode      : UART0 / Hardware CDC
  4. Brancher le câble sur le port « UART » de la carte pour téléverser.
     Ensuite, l'ordinateur doit être branché sur le port « USB » (natif)
     de la carte : c'est par lui que le pupitre devient une manette.
     (Si le téléversement échoue : maintenir BOOT, appuyer sur RST,
      relâcher BOOT, puis téléverser.)
  Aucune bibliothèque externe : USB.h et USBHIDGamepad.h sont fournies
  avec le paquet esp32.

  ---------------------------------------------------------------------------
  ⚡ ESP32-S3 = logique 3,3 V. Alimenter TOUS les capteurs en 3,3 V
     (broche 3V3), JAMAIS en 5 V : une tension > 3,3 V sur une entrée
     détruit le microcontrôleur.

  CORRESPONDANCE (= « Préréglage du micrologiciel fourni » du simulateur ;
  sinon, utiliser « Assigner » dans Commandes et réglages > Pupitre)

    Axe envoyé    Fonction                   GPIO   Capteur
    X             Volant                     1      potentiomètre 10 tours 10 kΩ
    Y             Pédale d'accélérateur      2      capteur Hall SS49E + aimant
    Z             Pédale de frein            4      capteur Hall SS49E + aimant
    Rx            Pédale d'approche lente    5      capteur Hall SS49E + aimant
    Ry            Levier de levée            6      capteur Hall SS49E + aimant
    Rz            Levier d'inclinaison       7      capteur Hall SS49E + aimant
    (GPIO 1 à 10 = convertisseur ADC1. Le GPIO 3 est évité : broche de
     configuration au démarrage.)

    Bouton  Fonction                          GPIO
    0       Inverseur marche AVANT            11
    1       Inverseur marche ARRIÈRE          12
    2       Klaxon                            13
    3       Frein de stationnement serré      14
    4       Ceinture bouclée                  15
    5       Clé de contact sur MARCHE         16
    6       Regarder derrière                 17
    7       Caméra                            18
    8       Mode précis                       21
    9       Pause / menu                      39
    10-15   Navigation (haut, bas, gauche,    8  (échelle de résistances,
            droite, valider, retour)              une seule entrée analogique)

    Contacts : entre le GPIO et GND (résistance de tirage interne activée).
    DEL témoin facultative : GPIO 40 -> résistance 220 Ω -> DEL -> GND.
    GPIO libres utiles : 9, 10 (analogiques), 41, 42, 47.
    À NE PAS utiliser : 0, 3, 45, 46 (démarrage), 19, 20 (USB),
                        26 à 37 (mémoire flash / PSRAM), 38 et 48 (DEL RGB).

  Le sens et la plage de chaque axe se règlent par la CALIBRATION dans le
  simulateur : inutile de modifier ce code si un capteur est monté à l'envers.
  ---------------------------------------------------------------------------
  Mettre DEBUG à 1 pour afficher les valeurs dans le Moniteur série.
  ===========================================================================
*/

#ifndef ARDUINO_USB_MODE
#error "Cette carte n'a pas d'USB natif : choisir un ESP32-S3 (ou S2)."
#elif ARDUINO_USB_MODE == 1
#error "Dans le menu Outils, régler « USB Mode » sur « USB-OTG (TinyUSB) »."
#endif

#include "USB.h"
#include "USBHIDGamepad.h"

#define DEBUG 0

USBHIDGamepad Gamepad;

// ---------------------------------------------------------------- Broches
const uint8_t NB_AXES = 6;
const uint8_t AXIS_PINS[NB_AXES] = { 1, 2, 4, 5, 6, 7 };     // X, Y, Z, Rx, Ry, Rz
const uint8_t NB_DIRECT_BUTTONS = 10;
const uint8_t BUTTON_PINS[NB_DIRECT_BUTTONS] = { 11, 12, 13, 14, 15, 16, 17, 18, 21, 39 };
const uint8_t NAV_PIN = 8;
const uint8_t LED_PIN = 40;
const uint8_t NAV_FIRST_BUTTON = 10;   // boutons 10 à 15
const uint8_t NB_BUTTONS = 16;

// ---------------------------------------------------------------- Réglages
const uint8_t OVERSAMPLE = 8;          // lectures moyennées (l'ADC de l'ESP32 est bruité)
const float SMOOTHING = 0.25f;         // filtre (0 = très lisse, 1 = brut)
const uint8_t DEBOUNCE_MS = 10;        // anti-rebond des contacts
const uint16_t LOOP_US = 4000;         // 250 lectures par seconde
const uint16_t KEEPALIVE_MS = 50;      // renvoi périodique de l'état

// Échelle de résistances de navigation (cahier des charges, §6.4) :
// tirage 10 kΩ vers 3,3 V ; chaque bouton relie l'entrée à GND via :
//   Valider 0 Ω, Haut 1 kΩ, Bas 2,2 kΩ, Gauche 3,9 kΩ, Droite 6,8 kΩ, Retour 15 kΩ
// Tensions théoriques (mV) : 0, 300, 595, 926, 1336, 1980 ; aucun = 3300.
// Seuils = milieux entre deux valeurs voisines (mesure en millivolts).
const uint16_t NAV_THRESHOLDS_MV[6] = { 150, 447, 760, 1131, 1658, 2640 };
const uint8_t NAV_ORDER[6] = { 14, 10, 11, 12, 13, 15 }; // valider, haut, bas, gauche, droite, retour

// ---------------------------------------------------------------- État
float axisFiltered[NB_AXES];
int8_t axisSent[NB_AXES];
uint32_t buttonBits = 0;
bool btnStable[NB_BUTTONS];
bool btnLast[NB_BUTTONS];
unsigned long btnChangedAt[NB_BUTTONS];
unsigned long lastLoopUs = 0, lastSendMs = 0;
bool dirty = true;

// ---------------------------------------------------------------- Outils
int readAveraged(uint8_t pin) {
  long sum = 0;
  for (uint8_t i = 0; i < OVERSAMPLE; i++) sum += analogRead(pin);  // 0 à 4095
  return (int)(sum / OVERSAMPLE);
}

// 0..4095 -> -127..127 (format des axes de la manette USB de l'ESP32)
int8_t toAxis(float raw) {
  long v = lroundf(raw * 254.0f / 4095.0f) - 127;
  if (v < -127) v = -127;
  if (v > 127) v = 127;
  return (int8_t)v;
}

int8_t readNav() {
  long sum = 0;
  for (uint8_t i = 0; i < OVERSAMPLE; i++) sum += analogReadMilliVolts(NAV_PIN);
  uint32_t mv = sum / OVERSAMPLE;
  for (uint8_t i = 0; i < 6; i++) {
    if (mv < NAV_THRESHOLDS_MV[i]) return NAV_ORDER[i];
  }
  return -1;
}

void debounce(uint8_t i, bool raw, unsigned long now) {
  if (raw != btnLast[i]) {
    btnLast[i] = raw;
    btnChangedAt[i] = now;
  } else if (raw != btnStable[i] && now - btnChangedAt[i] >= DEBOUNCE_MS) {
    btnStable[i] = raw;
    if (raw) buttonBits |= (1UL << i); else buttonBits &= ~(1UL << i);
    dirty = true;
  }
}

// ---------------------------------------------------------------- Programme
void setup() {
  for (uint8_t i = 0; i < NB_DIRECT_BUTTONS; i++) pinMode(BUTTON_PINS[i], INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  analogReadResolution(12);
  analogSetAttenuation(ADC_11db);      // plage de mesure ≈ 0 à 3,1 V

  for (uint8_t i = 0; i < NB_AXES; i++) {
    axisFiltered[i] = readAveraged(AXIS_PINS[i]);
    axisSent[i] = toAxis(axisFiltered[i]);
  }
  for (uint8_t i = 0; i < NB_BUTTONS; i++) { btnStable[i] = false; btnLast[i] = false; btnChangedAt[i] = 0; }

  // Nom affiché par l'ordinateur (et par le simulateur)
  USB.productName("Pupitre chariot CFP");
  USB.manufacturerName("Centre de formation professionnelle");
  Gamepad.begin();
  USB.begin();

#if DEBUG
  Serial.begin(115200);
#endif
  for (uint8_t i = 0; i < 3; i++) { digitalWrite(LED_PIN, HIGH); delay(80); digitalWrite(LED_PIN, LOW); delay(80); }
}

void loop() {
  unsigned long nowUs = micros();
  if (nowUs - lastLoopUs < LOOP_US) return;
  lastLoopUs = nowUs;
  unsigned long now = millis();

  // Axes : moyenne + filtre ; envoi seulement si la valeur 8 bits change
  for (uint8_t i = 0; i < NB_AXES; i++) {
    int raw = readAveraged(AXIS_PINS[i]);
    axisFiltered[i] += SMOOTHING * (raw - axisFiltered[i]);
    int8_t v = toAxis(axisFiltered[i]);
    if (v != axisSent[i]) { axisSent[i] = v; dirty = true; }
  }

  // Contacts directs (actifs à l'état bas)
  for (uint8_t i = 0; i < NB_DIRECT_BUTTONS; i++) debounce(i, digitalRead(BUTTON_PINS[i]) == LOW, now);

  // Navigation : échelle de résistances sur une seule entrée
  int8_t nav = readNav();
  for (uint8_t b = NAV_FIRST_BUTTON; b < NB_BUTTONS; b++) debounce(b, nav == (int8_t)b, now);

  if (dirty || now - lastSendMs >= KEEPALIVE_MS) {
    // Ordre des paramètres : x, y, z, rz, rx, ry, chapeau, boutons
    Gamepad.send(axisSent[0], axisSent[1], axisSent[2], axisSent[5], axisSent[3], axisSent[4], HAT_CENTER, buttonBits);
    lastSendMs = now;
    dirty = false;
  }

  digitalWrite(LED_PIN, (now / 500) % 2);   // clignotement lent = fonctionnement normal

#if DEBUG
  static unsigned long lastPrint = 0;
  if (now - lastPrint > 200) {
    lastPrint = now;
    Serial.print("Axes:");
    for (uint8_t i = 0; i < NB_AXES; i++) { Serial.print(' '); Serial.print(axisSent[i]); }
    Serial.print("  Nav(mV):"); Serial.print(analogReadMilliVolts(NAV_PIN));
    Serial.print("  Boutons:");
    for (uint8_t i = 0; i < NB_BUTTONS; i++) Serial.print((buttonBits >> i) & 1);
    Serial.println();
  }
#endif
}
