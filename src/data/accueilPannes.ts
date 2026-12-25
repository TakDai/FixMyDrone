// L'accueil part de ce que le pilote voit. Chaque panne renvoie au diagnostic complet de sa pièce
// (diagnosticKnowledgeBase.ts), dont sont tirées la cause, la réparation et les outils.
export interface PanneAccueil {
  id: string;
  signe: string;
  piece: string;
  image: string;
  diagnostic: string;
  cause: string;
  gestes: string[];
  outils: string;
  attention?: string;
}

export const PANNES_ACCUEIL: PanneAccueil[] = [
  {
    id: 'armer', signe: 'Il refuse d’armer', piece: 'Contrôleur de vol', image: '/images/components/fc.svg', diagnostic: 'fc',
    cause: 'Betaflight bloque le départ par sécurité.',
    gestes: ['Tape « status » dans le CLI : il nomme ce qui bloque.', 'THROTTLE : fais descendre les gaz sous 1050.', 'RX_LOSS : allume la radio et vérifie la liaison.'],
    outils: 'Câble USB, Betaflight',
  },
  {
    id: 'noire', signe: 'L’image est noire', piece: 'Émetteur vidéo', image: '/images/components/vtx.svg', diagnostic: 'vtx',
    cause: 'La nappe de la caméra s’est débranchée.',
    gestes: ['Débranche le câble de la caméra, puis remets-le jusqu’au clic.', 'S’il est pincé ou plié, remplace-le.'],
    outils: 'Pince en plastique, câble de rechange',
  },
  {
    id: 'vrille', signe: 'Il part en vrille', piece: 'ESC', image: '/images/components/esc.svg', diagnostic: 'motors',
    cause: 'Un moteur perd la synchronisation en plein vol.',
    gestes: ['Dans Bluejay, passe Demag Compensation sur High.', 'Règle Motor Timing entre 20 et 23°.', 'Vérifie la fréquence : 24 kHz pour un 5 pouces.'],
    outils: 'Câble USB, ESC Configurator', attention: 'Ne vole au-dessus de personne tant que ce n’est pas réglé.',
  },
  {
    id: 'broute', signe: 'Un moteur broute', piece: 'Moteur', image: '/images/components/motor.svg', diagnostic: 'motors',
    cause: 'Une des trois soudures ne passe plus.',
    gestes: ['Démonte les hélices.', 'Refais les trois soudures, fer à 380 °C, avec du flux.', 'Toujours là ? Échange deux moteurs pour savoir lequel est mort.'],
    outils: 'Fer à souder, flux, multimètre', attention: 'Ne force pas les gaz : tu grillerais l’ESC.',
  },
  {
    id: 'radio', signe: 'La radio ne répond plus', piece: 'Récepteur', image: '/images/components/rx.svg', diagnostic: 'rx',
    cause: 'La phrase ou la version ne correspond pas à ta radio.',
    gestes: ['Connecte-toi au Wi-Fi du récepteur, page 10.0.0.1.', 'Entre exactement la même phrase que sur ta radio.', 'Mets les deux à la même version d’ExpressLRS.'],
    outils: 'Téléphone, ExpressLRS Configurator',
  },
  {
    id: 'rose', signe: 'L’image devient rose', piece: 'Caméra', image: '/images/components/camera.svg', diagnostic: 'cam',
    cause: 'La masse de la caméra et celle du VTX se gênent.',
    gestes: ['Soude les deux masses au même endroit du contrôleur.', 'Isole la caméra du carbone avec des vis en nylon.', 'Ajoute un condensateur de 1000 µF sur l’alimentation.'],
    outils: 'Fer à souder, multimètre, condensateur',
  },
  {
    id: 'coupe', signe: 'Il s’éteint en vol', piece: 'Batterie', image: '/images/components/lipo.svg', diagnostic: 'lipo',
    cause: 'La prise XT60 a pris du jeu.',
    gestes: ['Écarte à peine les broches mâles avec une lame fine.', 'Prise noircie ou fondue : remplace-la.', 'Vérifie la soudure du câble sur l’ESC.'],
    outils: 'Cutter, fer de 60 W, prise XT60', attention: 'Débranche la batterie avant d’approcher une lame.',
  },
  {
    id: 'tremble', signe: 'Il tremble en ligne droite', piece: 'Châssis', image: '/images/components/frame.svg', diagnostic: 'frame',
    cause: 'Un bras est desserré, ou fissuré à l’intérieur.',
    gestes: ['Resserre les vis des bras avec du frein-filet bleu.', 'Un bras plie plus que les autres ? Change-le.', 'Regarde si une hélice est ébréchée.'],
    outils: 'Clés de 2 et 2,5 mm, frein-filet',
  },
];

export const PIECES_ACCUEIL = [
  ['motors', 'Moteurs', 'motor'], ['esc', 'ESC', 'esc'], ['fc', 'Contrôleur de vol', 'fc'], ['vtx', 'Émetteur vidéo', 'vtx'],
  ['rx', 'Récepteur', 'rx'], ['cam', 'Caméra', 'camera'], ['gps', 'GPS', 'gps'], ['lipo', 'Batterie', 'lipo'],
  ['frame', 'Châssis', 'frame'], ['goggle', 'Lunettes', 'fatshark'], ['radio', 'Radiocommande', 'tango'], ['configurator', 'Betaflight', 'betaflight'],
] as const;
