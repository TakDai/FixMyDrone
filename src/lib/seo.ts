// Données de référencement partagées : composants diagnostiqués et pages publiques.
export const SITE_URL = 'https://fixmydrone.fr';

export const DIAGNOSTIC_PAGES: Record<string, { name: string; keywords: string; canonical?: string }> = {
  motors: { name: 'Moteurs brushless', keywords: 'moteur qui chauffe, desync, roulement, bobinage, vibrations' },
  motor: { name: 'Moteurs brushless', keywords: 'moteur qui chauffe, desync, roulement, bobinage, vibrations', canonical: 'motors' },
  fc: { name: 'Contrôleur de vol (FC)', keywords: 'FC qui ne démarre plus, gyro, Betaflight, USB non reconnu, DFU' },
  esc: { name: 'ESC 4-en-1 et stack', keywords: 'ESC grillé, MOSFET, BLHeli, Bluejay, AM32, bips moteur' },
  frame: { name: 'Châssis carbone (frame)', keywords: 'bras cassé, vibrations, délaminage, vis desserrées' },
  cam: { name: 'Caméra FPV', keywords: 'image noire, neige, lignes, réglages OSD' },
  vtx: { name: 'Émetteur vidéo (VTX)', keywords: 'pas de vidéo, VTX qui chauffe, SmartAudio, canaux, puissance' },
  gps: { name: 'GPS et GPS Rescue', keywords: 'pas de satellites, fix GPS, GPS Rescue Betaflight' },
  rx: { name: 'Récepteur radio (RX)', keywords: 'bind ExpressLRS, failsafe, RSSI, LQ, perte de signal' },
  'antenna-rx': { name: 'Antenne du récepteur', keywords: 'portée radio, antenne arrachée, failsafe' },
  'antenna-vtx': { name: 'Antenne vidéo', keywords: 'polarisation, connecteur U.FL, portée vidéo' },
  vifly: { name: 'Vifly et buzzer', keywords: 'buzzer de recherche, retrouver son drone' },
  lipo: { name: 'Batteries LiPo', keywords: 'batterie gonflée, cellule déséquilibrée, résistance interne, stockage' },
  goggle: { name: 'Lunettes FPV (goggles)', keywords: 'DJI, Walksnail, HDZero, écran noir, firmware' },
  radio: { name: 'Radiocommande', keywords: 'EdgeTX, calibration des sticks, module ExpressLRS' },
  tango: { name: 'Radio TBS Tango', keywords: 'TBS Tango 2, Crossfire, gimbals' },
  configurator: { name: 'Configurateur', keywords: 'Betaflight Configurator, pilotes USB, connexion impossible' },
  betaflight: { name: 'Betaflight', keywords: 'flash du firmware, CLI, PID, filtres, presets' },
};

export const STATIC_PAGES = [
  { path: '/', priority: 1, changeFrequency: 'daily' as const },
  { path: '/catalogue/', priority: 0.9, changeFrequency: 'daily' as const },
  { path: '/forum/', priority: 0.8, changeFrequency: 'hourly' as const },
  { path: '/specs/', priority: 0.7, changeFrequency: 'weekly' as const },
];
