import React from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo minimaliste sans fond FixMyDrone :
 * Anamorphose pure en trait continu d'une frame de drone en X et d'une clé Allen en L.
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 36,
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
      {/* 4 moteurs minimalistes sans fond */}
      <circle cx="14" cy="14" r="5.5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="50" cy="14" r="5.5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="14" cy="50" r="5.5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="50" cy="50" r="5.5" stroke="currentColor" strokeWidth="2.8" />

      {/* Bras secondaire de la frame en X */}
      <path
        d="M18 46L46 18"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Clé Allen en L formant l'axe principal de la frame */}
      <path
        d="M46 46L18 18L27 9"
        stroke="#f59e0b"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Écrou hexagonal central épuré */}
      <polygon
        points="32,26.5 36.8,29.25 36.8,34.75 32,37.5 27.2,34.75 27.2,29.25"
        stroke="currentColor"
        strokeWidth="2.6"
        fill="none"
      />
    </svg>
  );
}
