import Link from 'next/link';
import { PlaceInstaller } from './PlaceInstaller';

/** Pied de page commun, posé dans layout.tsx : l'éditeur et les pages légales restent à un clic de partout. */
export function PiedDePage() {
  return (
    <footer className="border-t-2 border-dashed border-trait bg-fond text-black">
      <div className="mx-auto flex w-full max-w-[1432px] flex-wrap items-center justify-between gap-x-8 gap-y-1 px-5 py-4 text-[15px] sm:px-8 lg:px-12">
        <p>Un projet <a className="font-bold underline-offset-4 hover:underline" href="https://seeworld.fr">SEEWORLD</a></p>
        <PlaceInstaller />
        <nav aria-label="Informations" className="flex flex-wrap gap-x-6">
          {([['/mentions-legales/', 'Mentions légales'], ['/confidentialite/', 'Vie privée et cookies'], ['/cgu/', 'Conditions']] as const).map(([h, t]) => (
            <Link key={h} href={h} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{t}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
