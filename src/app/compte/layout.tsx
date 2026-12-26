import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mon profil | FixMyDrone',
  // Page personnelle : rien à indexer.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
