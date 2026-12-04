import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sujet du forum',
  alternates: { canonical: '/forum/' },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
