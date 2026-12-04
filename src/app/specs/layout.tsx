import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fiches techniques drone FPV : caractéristiques et compatibilités',
  description: 'Fiches techniques des composants de drone FPV : dimensions, tensions, protocoles, connecteurs et compatibilités entre moteurs, ESC, FC et systèmes vidéo.',
  alternates: { canonical: '/specs/' },
  openGraph: { title: 'Fiches techniques drone FPV : caractéristiques et compatibilités', description: 'Fiches techniques des composants de drone FPV : dimensions, tensions, protocoles, connecteurs et compatibilités entre moteurs, ESC, FC et systèmes vidéo.', url: '/specs/', images: '/opengraph-image.png' },
  twitter: { title: 'Fiches techniques drone FPV : caractéristiques et compatibilités', description: 'Fiches techniques des composants de drone FPV : dimensions, tensions, protocoles, connecteurs et compatibilités entre moteurs, ESC, FC et systèmes vidéo.', images: '/opengraph-image.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
