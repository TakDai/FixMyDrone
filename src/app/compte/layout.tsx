import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mon compte | FixMyDrone',
  // Page personnelle : rien à indexer.
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
