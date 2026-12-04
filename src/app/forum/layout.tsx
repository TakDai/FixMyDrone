import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forum d\'entraide drone FPV : pannes et réparations | FixMyDrone',
  description:
    'Forum francophone de dépannage FPV : posez votre panne (desync, failsafe, VTX, Betaflight, ExpressLRS) et retrouvez les solutions de la communauté.',
  alternates: { canonical: '/forum/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
