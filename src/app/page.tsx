import type { Metadata } from 'next';
import Link from 'next/link';
import HomeClient from './HomeClient';
import { DIAGNOSTIC_DEFINITIONS } from '@/data/diagnosticKnowledgeBase';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// La page d'accueil est une table de drone interactive dessinée en JS : sans
// ce bloc, Google ne voyait ni titre ni lien vers les guides (page « vide »).
// Le H1 et la liste des guides restent lisibles par les lecteurs d'écran.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://fixmydrone.fr/#website',
      url: 'https://fixmydrone.fr/',
      name: 'FixMyDrone.fr',
      inLanguage: 'fr-FR',
      description:
        "Entraide et diagnostics de pannes pour drones FPV : moteurs, ESC, contrôleur de vol, VTX, radio et batteries.",
    },
    {
      '@type': 'Organization',
      '@id': 'https://fixmydrone.fr/#organization',
      name: 'FixMyDrone.fr',
      url: 'https://fixmydrone.fr/',
      logo: 'https://fixmydrone.fr/icon.svg',
      sameAs: ['https://github.com/TakDai/FixMyDrone', 'https://multi-motors.fr/', 'https://seeworld.fr/'],
      parentOrganization: { '@type': 'Organization', name: 'SEEWORLD', url: 'https://seeworld.fr/' },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">
        FixMyDrone — dépannage et diagnostic de pannes de drone FPV
      </h1>
      <HomeClient />
      <nav aria-label="Guides de diagnostic par composant" className="sr-only">
        <p>
          Choisissez la pièce en panne de votre quad FPV pour lancer un diagnostic guidé : symptômes,
          causes probables et réparations.
        </p>
        <ul>
          {Object.values(DIAGNOSTIC_DEFINITIONS).map((def) => (
            <li key={def.id}>
              <Link href={`/diagnostic/${def.id}/`}>Diagnostic {def.componentName}</Link>
            </li>
          ))}
          <li><Link href="/catalogue/">Catalogue de pièces FPV</Link></li>
          <li><Link href="/forum/">Forum d&apos;entraide FPV</Link></li>
        </ul>
      </nav>
    </>
  );
}
