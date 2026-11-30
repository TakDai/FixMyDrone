import React, { useId } from 'react';

interface FixMyDroneLogoProps {
  className?: string;
  size?: number;
}

/**
 * Logo FixMyDrone haute lisibilité :
 * Frame FPV en X avec évidements moteurs/BTR nets et clé Allen en L intégrée par découpe négative.
 */
export function FixMyDroneLogo({
  className = 'text-black',
  size = 38,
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
          {/* 4 évidements moteurs */}
          <circle cx="13.5" cy="13.5" r="3.5" fill="black" />
          <circle cx="50.5" cy="13.5" r="3.5" fill="black" />
          <circle cx="13.5" cy="50.5" r="3.5" fill="black" />
          <circle cx="50.5" cy="50.5" r="3.5" fill="black" />
          {/* Séparation négative nette autour de la clé Allen */}
          <path
            d="M49 49L18.5 18.5L27 10"
            stroke="black"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Empreinte hexagonale BTR au centre */}
          <polygon
            points="32,27.2 36.2,29.6 36.2,34.4 32,36.8 27.8,34.4 27.8,29.6"
            fill="black"
          />
        </mask>
      </defs>

      {/* Frame en X complète et contrastée (sans opacité terne) */}
      <g mask={`url(#${maskId})`}>
        <path
          d="M13.5 13.5L50.5 50.5M13.5 50.5L50.5 13.5"
          stroke="currentColor"
          strokeWidth="6.4"
          strokeLinecap="round"
        />
        <circle cx="13.5" cy="13.5" r="7" fill="currentColor" />
        <circle cx="50.5" cy="13.5" r="7" fill="currentColor" />
        <circle cx="13.5" cy="50.5" r="7" fill="currentColor" />
        <circle cx="50.5" cy="50.5" r="7" fill="currentColor" />
        <polygon
          points="32,22 40.7,27 40.7,37 32,42 23.3,37 23.3,27"
          fill="currentColor"
        />
      </g>

      {/* Clé Allen en L ambre anodisé, nette et lisible même en petit format */}
      <path
        d="M48.5 48.5L19 19L27.5 10.5"
        stroke="#f59e0b"
        strokeWidth="5.4"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <polygon
        points="27.5,7.2 30.2,9.8 28.6,13.2 25,12.4 24.4,8.8"
        fill="#f59e0b"
      />
    </svg>
  );
}
