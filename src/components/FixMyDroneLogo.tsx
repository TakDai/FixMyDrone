import React, { useId } from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo architectural FixMyDrone :
 * Frame FPV True-X sculptée avec Stack hexagonale centrale,
 * fusionnée en anamorphose avec une clé Allen biseautée en L.
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 34,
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
      aria-label="FixMyDrone — Anamorphose frame de drone FPV et clé Allen"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          {/* Évidements circulaires des 4 moteurs */}
          <circle cx="13.5" cy="13.5" r="3.4" fill="black" />
          <circle cx="50.5" cy="13.5" r="3.4" fill="black" />
          <circle cx="13.5" cy="50.5" r="3.4" fill="black" />
          <circle cx="50.5" cy="50.5" r="3.4" fill="black" />
          {/* Empreinte hexagonale BTR au centre de la stack */}
          <polygon
            points="32,27.2 36.2,29.6 36.2,34.4 32,36.8 27.8,34.4 27.8,29.6"
            fill="black"
          />
        </mask>
      </defs>

      {/* Silhouette sculptée de la frame True-X (bras secondaires + 4 supports moteurs + plaque centrale) */}
      <g mask={`url(#${maskId})`}>
        {/* Bras secondaires (haut-droit <-> bas-gauche) */}
        <path
          d="M13.5 50.5L50.5 13.5"
          stroke="currentColor"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeOpacity="0.22"
        />
        {/* 4 anneaux moteurs aux coins */}
        <circle cx="13.5" cy="13.5" r="6.8" fill="currentColor" fillOpacity="0.22" />
        <circle cx="50.5" cy="13.5" r="6.8" fill="currentColor" fillOpacity="0.22" />
        <circle cx="13.5" cy="50.5" r="6.8" fill="currentColor" fillOpacity="0.22" />
        <circle cx="50.5" cy="50.5" r="6.8" fill="currentColor" fillOpacity="0.22" />

        {/* Bras principal en anamorphose : Clé Allen en L (manche diagonal + coude 90° + tête courte) */}
        <path
          d="M50.5 50.5L18.5 18.5L26.5 10.5"
          stroke="currentColor"
          strokeWidth="6.6"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        {/* Raccord moteur haut-gauche depuis le coude */}
        <path
          d="M18.5 18.5L13.5 13.5"
          stroke="currentColor"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeOpacity="0.22"
        />

        {/* Plaque centrale octogonale / hexagonale de la stack FC */}
        <polygon
          points="32,22.5 40.2,27.25 40.2,36.75 32,41.5 23.8,36.75 23.8,27.25"
          fill="currentColor"
        />
      </g>

      {/* Facette biseautée ambre anodisé sur la clé Allen (lecture 3D hexagonale immédiate) */}
      <path
        d="M46.2 49.4L19.4 22.6C17.2 20.4 17.2 16.8 19.4 14.6L27.8 6.2"
        stroke="#f59e0b"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Embout hexagonal net de la clé Allen */}
      <polygon
        points="27.8,4.6 29.8,6.2 28.4,8.6 25.8,8.2 25.4,5.8"
        fill="#f59e0b"
      />
    </svg>
  );
}
