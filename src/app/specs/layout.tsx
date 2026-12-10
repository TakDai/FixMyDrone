import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fiches techniques des pièces FPV | FixMyDrone',
  description:
    'Fiches techniques des composants de drone FPV : caractéristiques, pannes fréquentes et liens vers le diagnostic guidé.',
  alternates: { canonical: '/specs/' },
  openGraph: { title: 'Fiches techniques des pièces FPV | FixMyDrone', description: 'Fiches techniques des composants de drone FPV : caractéristiques, pannes fréquentes et liens vers le diagnostic guidé.', url: '/specs/', type: 'website', siteName: 'FixMyDrone.fr', locale: 'fr_FR', images: [{ url: '/og-fixmydrone.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Fiches techniques des pièces FPV | FixMyDrone', description: 'Fiches techniques des composants de drone FPV : caractéristiques, pannes fréquentes et liens vers le diagnostic guidé.', images: ['/og-fixmydrone.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
