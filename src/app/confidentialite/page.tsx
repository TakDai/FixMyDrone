import type { Metadata } from 'next';
import { PageLegale, Partie } from '@/components/PageLegale';

export const metadata: Metadata = {
  title: 'Vie privée et cookies | FixMyDrone',
  description: 'Ce que fixmydrone.fr garde dans ton navigateur, ce que reçoit l’hébergeur, et tes droits. Ni pistage, ni publicité.',
  alternates: { canonical: '/confidentialite/' },
};

export default function Page() {
  return (
    <PageLegale titre="Vie privée et cookies" chapo="Ton profil reste dans ton navigateur. Rien n’est envoyé.">
      <Partie titre="Dans ton navigateur" id="cookies">
        <p>Il n’y a pas de compte en ligne. Ton pseudo, tes niveaux, tes rapports, tes messages et tes votes sont gardés dans ce navigateur, sur cet appareil. Le site n’y a pas accès, et personne d’autre non plus.</p>
        <p>C’est du stockage nécessaire au service que tu demandes&nbsp;: il n’y a donc rien à accepter. Aucun cookie, aucune mesure d’audience, aucune publicité.</p>
        <p>Pour tout effacer, vide les données de fixmydrone.fr dans les réglages de ton navigateur.</p>
      </Partie>
      <Partie titre="Ce que reçoivent les serveurs">
        <p>OVH, qui héberge le site en France, garde un journal technique des visites avec l’adresse IP, pour la sécurité et ses obligations légales.</p>
        <p>Le catalogue est lu sur multi-motors.fr, un autre site de Tom Bigot, chez le même hébergeur.</p>
        <p>Les liens vers GitHub, Reddit ou une boutique ouvrent d’autres sites, avec leurs propres règles.</p>
      </Partie>
      <Partie titre="Messages repris de GitHub" id="github">
        <p>Certaines fiches citent une discussion publique, avec le pseudo de son auteur et un lien. Le but est d’aider à réparer (intérêt légitime). La fiche reste tant que la discussion est utile et publique.</p>
      </Partie>
      <Partie titre="Tes droits">
        <p>Le responsable est Tom Bigot. Pour consulter, corriger ou effacer une donnée qui te concerne, ou t’opposer à son usage, écris à <a href="mailto:contact@seeworld.fr">contact@seeworld.fr</a>&nbsp;: tu as une réponse sous un mois. Si elle ne te convient pas, tu peux saisir <a href="https://www.cnil.fr/fr/plaintes">la CNIL</a>.</p>
        <p>Mise à jour le 26 décembre 2026.</p>
      </Partie>

    </PageLegale>
  );
}
