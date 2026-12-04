import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mon compte',
  alternates: { canonical: '/compte/' },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
