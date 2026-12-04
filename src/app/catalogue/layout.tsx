import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catalogue de pièces drone FPV : moteurs, ESC, FC, VTX | FixMyDrone',
  description:
    'Catalogue des pièces de drone FPV reliées aux diagnostics de pannes : moteurs brushless, ESC, contrôleurs de vol, VTX, caméras, radios et batteries.',
  alternates: { canonical: '/catalogue/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
