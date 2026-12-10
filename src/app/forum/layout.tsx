import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forum d\'entraide drone FPV : pannes et réparations | FixMyDrone',
  description:
    'Forum francophone de dépannage FPV : posez votre panne (desync, failsafe, VTX, Betaflight, ExpressLRS) et retrouvez les solutions de la communauté.',
  alternates: { canonical: '/forum/' },
  openGraph: { title: 'Forum d\'entraide drone FPV : pannes et réparations | FixMyDrone', description: 'Forum francophone de dépannage FPV : posez votre panne (desync, failsafe, VTX, Betaflight, ExpressLRS) et retrouvez les solutions de la communauté.', url: '/forum/', type: 'website', siteName: 'FixMyDrone.fr', locale: 'fr_FR', images: [{ url: '/og-fixmydrone.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Forum d\'entraide drone FPV : pannes et réparations | FixMyDrone', description: 'Forum francophone de dépannage FPV : posez votre panne (desync, failsafe, VTX, Betaflight, ExpressLRS) et retrouvez les solutions de la communauté.', images: ['/og-fixmydrone.png'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
