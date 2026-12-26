import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forum de dépannage de drones FPV | FixMyDrone',
  description:
    'Pannes de drones FPV déjà résolues, résumées en français : desync, failsafe, vidéo, Betaflight, ExpressLRS. Cherche la tienne par pièce ou par marque.',
  alternates: { canonical: '/forum/' },
  openGraph: { title: 'Forum de dépannage de drones FPV | FixMyDrone', description: 'Pannes de drones FPV déjà résolues, résumées en français : desync, failsafe, vidéo, Betaflight, ExpressLRS. Cherche la tienne par pièce ou par marque.', url: '/forum/', type: 'website', siteName: 'FixMyDrone.fr', locale: 'fr_FR', images: [{ url: '/og-fixmydrone.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Forum de dépannage de drones FPV | FixMyDrone', description: 'Pannes de drones FPV déjà résolues, résumées en français : desync, failsafe, vidéo, Betaflight, ExpressLRS. Cherche la tienne par pièce ou par marque.', images: ['/og-fixmydrone.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
