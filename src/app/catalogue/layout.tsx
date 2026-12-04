import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catalogue de pièces drone FPV : moteurs, ESC, FC, VTX, récepteurs',
  description: 'Catalogue interconnecté des pièces de drone FPV : moteurs brushless, ESC 4-en-1, contrôleurs de vol, VTX, caméras, récepteurs ExpressLRS et batteries, avec leurs pannes connues.',
  alternates: { canonical: '/catalogue/' },
  openGraph: { title: 'Catalogue de pièces drone FPV : moteurs, ESC, FC, VTX, récepteurs', description: 'Catalogue interconnecté des pièces de drone FPV : moteurs brushless, ESC 4-en-1, contrôleurs de vol, VTX, caméras, récepteurs ExpressLRS et batteries, avec leurs pannes connues.', url: '/catalogue/', images: '/opengraph-image.png' },
  twitter: { title: 'Catalogue de pièces drone FPV : moteurs, ESC, FC, VTX, récepteurs', description: 'Catalogue interconnecté des pièces de drone FPV : moteurs brushless, ESC 4-en-1, contrôleurs de vol, VTX, caméras, récepteurs ExpressLRS et batteries, avec leurs pannes connues.', images: '/opengraph-image.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
