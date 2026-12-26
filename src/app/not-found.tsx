import type { Metadata } from 'next';
import Link from 'next/link';
import { BOUTON, SECOND } from '@/components/formes';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';

export const metadata: Metadata = {
  title: 'Page introuvable | FixMyDrone',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-fond text-black flex flex-col font-sans">
      <header className="border-b-2 border-dashed border-trait"><EcosystemTopNav /></header>
      <main className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-[42px] sm:text-6xl font-bold leading-none tracking-[-0.03em]">Page introuvable</h1>
        <p className="max-w-md text-lg leading-snug">
          Cette adresse n’existe pas ou plus. Repars du schéma du drone, ou cherche ta panne dans le forum.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className={BOUTON}>
            Schéma du drone
          </Link>
          <Link href="/forum" className={SECOND}>
            Forum
          </Link>
        </div>
      </main>
    </div>
  );
}
