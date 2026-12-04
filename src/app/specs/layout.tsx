import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fiches techniques des pièces FPV | FixMyDrone',
  description:
    'Fiches techniques des composants de drone FPV : caractéristiques, pannes fréquentes et liens vers le diagnostic guidé.',
  alternates: { canonical: '/specs/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
