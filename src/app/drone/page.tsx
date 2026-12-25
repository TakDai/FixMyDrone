import type { Metadata } from 'next';
import DroneClient from './DroneClient';

export const metadata: Metadata = {
  title: 'Le drone éclaté — FixMyDrone',
  description: 'Toutes les pièces d’un drone FPV, à leur place : touche celle qui pose problème pour ouvrir sa fiche.',
  alternates: { canonical: '/drone/' },
};

export default function PageDrone() {
  return (
    <>
      <h1 className="sr-only">Le drone éclaté : toutes les pièces d’un drone FPV</h1>
      <DroneClient />
    </>
  );
}
