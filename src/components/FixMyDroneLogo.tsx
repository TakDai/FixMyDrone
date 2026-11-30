import React, { useId } from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo Monogramme FixMyDrone :
 * Lettre F formée par une clé Allen en L (tige + coude supérieur)
 * et une hélice FPV avec écrou hexagonal central (barre médiane).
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
      aria-label="FixMyDrone — Monogramme F, clé Allen et hélice FPV"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          {/* Découpe négative nette pour le passage de l'hélice devant la clé Allen */}
          <path
            d="M12 36 C16 30.5 26 30.5 31 36 C26 41.5 16 41.5 12 36 Z"
            fill="black"
          />
          <circle cx="36" cy="36" r="7.5" fill="black" />
        </mask>
      </defs>

      {/* Clé Allen en L formant la colonne et la barre haute du F */}
      <path
        d="M20 55 V20 C20 14.5 24.5 10 30 10 H47"
        stroke="currentColor"
        strokeWidth="7.5"
        strokeLinecap="butt"
        mask={`url(#${maskId})`}
      />

      {/* Hélice FPV formant la barre centrale du F */}
      <path
        d="M31.5 36 C25.5 32.6 18 33.2 14.5 36 C18 38.8 25.5 39.4 31.5 36 Z"
        fill="currentColor"
      />
      <path
        d="M40.5 36 C46.5 32.6 54 33.2 57.5 36 C54 38.8 46.5 39.4 40.5 36 Z"
        fill="currentColor"
      />

      {/* Moyeu d'hélice + écrou hexagonal ambre */}
      <circle cx="36" cy="36" r="5.2" fill="currentColor" />
      <polygon
        points="36,32.7 38.85,34.35 38.85,37.65 36,39.3 33.15,37.65 33.15,34.35"
        fill="#f59e0b"
      />
    </svg>
  );
}
