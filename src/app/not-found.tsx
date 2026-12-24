import type { Metadata } from 'next';
import Link from 'next/link';
import { EcosystemTopNav } from '@/components/EcosystemTopNav';

export const metadata: Metadata = {
  title: 'Page introuvable | FixMyDrone',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-fond text-black flex flex-col font-sans">
      <EcosystemTopNav />
      <main className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl sm:text-3xl font-black">Page introuvable</h1>
        <p className="max-w-md text-sm text-zinc-500">
          Cette adresse n&apos;existe pas ou plus. Repars du schéma du drone, ou cherche ta panne dans le forum.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="px-5 py-2.5 rounded-xl bg-peche border border-black text-sm font-bold">
            Schéma du drone
          </Link>
          <Link href="/forum" className="px-5 py-2.5 rounded-xl bg-white border border-black text-sm font-bold">
            Forum
          </Link>
        </div>
      </main>
    </div>
  );
}
