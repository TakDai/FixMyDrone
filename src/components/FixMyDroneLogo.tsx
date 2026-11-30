import React, { useId } from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo FixMyDrone :
 * Hélice FPV bipale parfaitement alignée à 45° (symétrie par rotation exacte de 180°)
 * avec moyeu écrou hexagonal ajouré, sans fond.
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 36,
}: FixMyDroneLogoProps) {
  const maskId = useId();
  const bladePath =
    'M39.5 30.2 C44.5 27.2 51.5 27.6 59.2 30.4 C60.6 31 60.6 32.8 59 33.4 C51.5 35.4 44.5 35 39.5 33.4 Z';
  const highlightPath = 'M43 30.3 C47.2 28.8 52.2 28.9 56.2 30.3';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="FixMyDrone — Hélice FPV et écrou hexagonal"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          {/* Évidement hexagonal central centré en (32, 32) */}
          <polygon
            points="32,26.8 36.5,29.4 36.5,34.6 32,37.2 27.5,34.6 27.5,29.4"
            fill="black"
          />
          {/* Reflets aérodynamiques symétriques sur les deux pales */}
          <path
            d={highlightPath}
            stroke="black"
            strokeWidth="1.4"
            strokeLinecap="round"
            transform="rotate(-45 32 32)"
          />
          <path
            d={highlightPath}
            stroke="black"
            strokeWidth="1.4"
            strokeLinecap="round"
            transform="rotate(135 32 32)"
          />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* Pale haut-droite (-45°) */}
        <path d={bladePath} fill="currentColor" transform="rotate(-45 32 32)" />
        {/* Pale bas-gauche (+135°, alignement exact à 180°) */}
        <path d={bladePath} fill="currentColor" transform="rotate(135 32 32)" />
        {/* Écrou hexagonal central */}
        <polygon
          points="32,21.5 41.1,26.75 41.1,37.25 32,42.5 22.9,37.25 22.9,26.75"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
