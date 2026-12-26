import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pièces de drone FPV : moteurs, ESC, VTX | FixMyDrone',
  description:
    'Catalogue des pièces de drone FPV reliées aux diagnostics de pannes : moteurs brushless, ESC, contrôleurs de vol, VTX, caméras, radios et batteries.',
  alternates: { canonical: '/catalogue/' },
  openGraph: { title: 'Pièces de drone FPV : moteurs, ESC, VTX | FixMyDrone', description: 'Catalogue des pièces de drone FPV reliées aux diagnostics de pannes : moteurs brushless, ESC, contrôleurs de vol, VTX, caméras, radios et batteries.', url: '/catalogue/', type: 'website', siteName: 'FixMyDrone.fr', locale: 'fr_FR', images: [{ url: '/og-fixmydrone.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Pièces de drone FPV : moteurs, ESC, VTX | FixMyDrone', description: 'Catalogue des pièces de drone FPV reliées aux diagnostics de pannes : moteurs brushless, ESC, contrôleurs de vol, VTX, caméras, radios et batteries.', images: ['/og-fixmydrone.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
