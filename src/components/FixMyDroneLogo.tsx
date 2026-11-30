import React from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
  accentColor?: string;
}

/**
 * Logo anamorphique FixMyDrone :
 * Fusion géométrique d'une frame de drone FPV en X (4 moteurs + stack centrale hexagonale)
 * et d'une clé Allen (clé BTR en L) dont le manche forme l'axe principal de la frame.
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 36,
  accentColor = '#f59e0b',
}: FixMyDroneLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="FixMyDrone — Anamorphose frame de drone et clé Allen"
    >
      {/* Bras secondaires de la frame en X (haut-droit <-> bas-gauche) */}
      <path
        d="M15 49L49 15"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
      <path
        d="M15 49L25 39M39 25L49 15"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Clé Allen anamorphosée : manche hexagonal formant l'axe principal + coude 90° + tête courte */}
      <path
        d="M49 49L20.5 20.5C18.5 18.5 18.5 15.5 20.5 13.5L27.5 6.5"
        stroke="currentColor"
        strokeWidth="6.4"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      {/* Facette interne de la clé Allen (lecture 3D hexagonale) */}
      <path
        d="M47.5 47.5L21 21C19.6 19.6 19.6 17.4 21 16L27 10"
        stroke={accentColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Prolongement bras haut-gauche vers le moteur 1 */}
      <path
        d="M21 21L14.5 14.5"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* 4 supports moteurs aux coins de la frame */}
      {/* Moteur Haut-Gauche */}
      <circle cx="14" cy="14" r="6.5" fill="white" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="14" cy="14" r="2" fill="currentColor" />
      {/* Moteur Haut-Droit */}
      <circle cx="50" cy="14" r="6.5" fill="white" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="50" cy="14" r="2" fill="currentColor" />
      {/* Moteur Bas-Gauche */}
      <circle cx="14" cy="50" r="6.5" fill="white" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="14" cy="50" r="2" fill="currentColor" />
      {/* Moteur Bas-Droit (bout du manche de la clé Allen) */}
      <circle cx="50" cy="50" r="6.5" fill="white" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="50" cy="50" r="2" fill={accentColor} />

      {/* Plateforme centrale de la frame (bus / stack FC) avec empreinte hexagonale BTR */}
      <polygon
        points="32,22 40.7,27 40.7,37 32,42 23.3,37 23.3,27"
        fill="currentColor"
      />
      <polygon
        points="32,26.5 36.8,29.25 36.8,34.75 32,37.5 27.2,34.75 27.2,29.25"
        fill="white"
      />
      <circle cx="32" cy="32" r="2" fill={accentColor} />
    </svg>
  );
}
