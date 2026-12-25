import type { Metadata } from 'next';
import Link from 'next/link';
import './accueil.css';
import Diagnostic from './Diagnostic';
import { FixMyDroneLogo } from '@/components/FixMyDroneLogo';
import { PIECES_ACCUEIL } from '@/data/accueilPannes';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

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
    <div className="ac fd">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="ac-haut">
        <Link className="ac-marque" href="/" aria-label="FixMyDrone, accueil"><FixMyDroneLogo size={34} /> FixMyDrone</Link>
        <nav aria-label="Navigation principale">
          <Link className="ac-lien masque" href="/catalogue/">Catalogue</Link>
          <Link className="ac-lien" href="/compte/">Compte</Link>
          <Link className="ac-bouton" href="/forum/">Forum</Link>
        </nav>
      </header>

      <main>
        <section className="fd-scene">
          <h1>Ton drone a quoi ?</h1>
          <Diagnostic />
        </section>

        <section className="fd-bloc" id="pieces">
          <div className="fd-tete">
            <h2>Tu sais déjà quelle pièce ?</h2>
            <Link className="ac-lien fd-suivre" href="/drone/">Voir le drone éclaté</Link>
          </div>
          <ul className="fd-pieces">
            {PIECES_ACCUEIL.map(([id, nom, image]) => (
              <li key={id}>
                <Link href={`/diagnostic/${id}/`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span><img src={`/images/components/${image}.svg`} alt="" loading="lazy" /></span>
                  <b>{nom}</b>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="fd-bloc fd-portes" aria-label="La suite">
          <Link href="/forum/">
            <h2>Rien ne colle ?</h2>
            <p>Décris ta panne sur le forum, montre une photo, et raconte comment tu l’as réparée.</p>
            <span className="fd-suivre">Aller au forum</span>
          </Link>
          <Link href="/catalogue/">
            <h2>Une pièce à changer ?</h2>
            <p>Moteurs, ESC, contrôleurs et émetteurs vidéo, avec les pannes connues de chacun.</p>
            <span className="fd-suivre">Ouvrir le catalogue</span>
          </Link>
        </section>
      </main>

      <footer className="ac-pied">
        <span>FixMyDrone. Un projet <a href="https://seeworld.fr/">Seeworld</a>.</span>
        <div><a href="https://multi-motors.fr/">Multi-Motors</a><Link href="/specs/">Fiches techniques</Link></div>
      </footer>
    </div>
  );
}
