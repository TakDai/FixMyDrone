import React, { useId } from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo FixMyDrone :
 * Hélice FPV diagonale épurée avec moyeu écrou hexagonal ajouré (sans fond).
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 36,
}: FixMyDroneLogoProps) {
  const maskId = useId();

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
          {/* Évidement hexagonal central */}
          <polygon
            points="32,26.6 36.7,29.3 36.7,34.7 32,37.4 27.3,34.7 27.3,29.3"
            fill="black"
          />
          {/* Reflet aérodynamique pale haut-droite */}
          <path
            d="M38.5 26 C42 20 47.5 14.5 52.5 11.5"
            stroke="black"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Reflet aérodynamique pale bas-gauche */}
          <path
            d="M25.5 38 C22 44 16.5 49.5 11.5 52.5"
            stroke="black"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* Pale haut-droite */}
        <path
          d="M35.5 28.5 C38 22 44 14 54.5 7.5 C56.5 6.3 58 7.5 56.5 9.8 C51 18.5 44 26 37.5 30.5 Z"
          fill="currentColor"
        />
        {/* Pale bas-gauche */}
        <path
          d="M28.5 35.5 C26 42 20 50 9.5 56.5 C7.5 57.7 6 56.5 7.5 54.2 C13 45.5 20 38 26.5 33.5 Z"
          fill="currentColor"
        />
        {/* Écrou hexagonal central */}
        <polygon
          points="32,21.5 41.1,26.75 41.1,37.25 32,42.5 22.9,37.25 22.9,26.75"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
