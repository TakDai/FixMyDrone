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
      name: 'FixMyDrone',
      alternateName: 'fixmydrone.fr',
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

const DECOR = `window.SAISONS = { scene: 'main', attente: 400, deco: 6, pause: true,
  accroche: ['#comp-fc g > rect', '#comp-esc g > rect', '#comp-gps g > rect', '#comp-vtx g > rect', '#comp-antenna-vtx g > rect', '#comp-frame g > rect'],
  chapeau: [['#comp-motor image', 0.62, 0.1, 0.62, 14], ['#comp-cam image', 0.5, 0.08, 0.95, 6], ['#comp-lipo image', 0.6, 0.36, 0.8, 8]],
  // les creux entre les pièces, en % de la scène
  zones: innerWidth < 900 ? [[4, 3, 90, 9], [6, 74, 88, 90]] : innerWidth / innerHeight > 1.85 ? [[3, 8, 10, 26], [88, 14, 95, 34], [4, 40, 11, 56], [69, 40, 73, 66], [3, 76, 9, 88], [88, 62, 95, 84]] : [[74, 4, 80, 26], [12, 36, 17, 44], [76, 32, 84, 58], [12, 3, 18, 9], [66, 62, 71, 84], [80, 60, 86, 90]] };`;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">
        FixMyDrone, trouver et réparer une panne de drone FPV
      </h1>
      <HomeClient />
      {/* Décors de saison et de fête : le drone reste le même, il s'habille. Voir public/saisons.js. */}
      <link rel="stylesheet" href="/saisons.css" precedence="default" />
      <script dangerouslySetInnerHTML={{ __html: DECOR }} />
      <script src="/saisons.js" defer />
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
