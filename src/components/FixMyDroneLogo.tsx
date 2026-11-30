import React, { useId } from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo minimaliste FixMyDrone :
 * Anamorphose épurée d'une frame de drone en X et d'une clé Allen en L.
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 32,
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
      aria-label="FixMyDrone — Frame de drone et clé Allen"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          <polygon
            points="32,28 35.5,30 35.5,34 32,36 28.5,34 28.5,30"
            fill="black"
          />
        </mask>
      </defs>

      {/* 4 rotors / moteurs minimalistes aux coins de la frame */}
      <circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.35" />
      <circle cx="50" cy="14" r="6" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.35" />
      <circle cx="14" cy="50" r="6" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.35" />
      <circle cx="50" cy="50" r="6" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.35" />

      {/* Bras secondaires de la frame (haut-droit <-> bas-gauche) */}
      <path
        d="M17.5 46.5L46.5 17.5"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeOpacity="0.32"
      />

      {/* Clé Allen en L formant l'axe principal de la frame */}
      <path
        d="M47 47L17.5 17.5L26.5 8.5"
        stroke="currentColor"
        strokeWidth="5.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Stack centrale hexagonale avec empreinte BTR ajourée */}
      <polygon
        points="32,23.5 39.4,27.75 39.4,36.25 32,40.5 24.6,36.25 24.6,27.75"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
