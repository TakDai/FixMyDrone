import type { Metadata } from 'next';
import { Faits, PageLegale, Partie } from '@/components/PageLegale';

export const metadata: Metadata = {
  title: 'Mentions légales | FixMyDrone',
  description: 'Qui édite fixmydrone.fr, qui l’héberge, d’où viennent les fiches et comment signaler un contenu.',
  alternates: { canonical: '/mentions-legales/' },
};

export default function Page() {
  return (
    <PageLegale titre="Mentions légales" chapo="Qui tient ce site, et d’où viennent ses informations.">
      <Partie titre="Éditeur">
        <Faits lignes={[['Entreprise', "Tom Bigot EI"], ['Statut', "Entrepreneur individuel (micro-entreprise)"], ['Siège', "100 Route des Moulins, 37360 Sonzay, France"], ['Téléphone', <><a href="tel:+33699414262">06 99 41 42 62</a></>], ['Email', <><a href="mailto:contact@seeworld.fr">contact@seeworld.fr</a></>], ['SIRET', "903 039 907 00014"], ['Registre', "Inscrit au Registre national des entreprises (RNE), SIREN 903 039 907"], ['TVA', "Non applicable, article 293 B du CGI"], ['Directeur de la publication', "Tom Bigot"]]} />
      </Partie>
      <Partie titre="Hébergeur">
        <Faits lignes={[['Société', "OVH SAS"], ['Siège', "2 rue Kellermann, 59100 Roubaix, France"], ['Téléphone', "1007 depuis la France, +33 9 72 10 10 07"], ['Site', <><a href="https://www.ovhcloud.com">ovhcloud.com</a></>]]} />
      </Partie>
      <Partie titre="D’où viennent les fiches" id="sources">
        <p>Les pannes et les réparations sont résumées à partir de discussions publiques&nbsp;: GitHub, Reddit, forums de pilotes. Quand l’origine est connue, la fiche porte un lien vers la discussion.</p>
        <p>Les catalogues viennent de <a href="https://multi-motors.fr">Multi-Motors</a>. Les marques et les photos de produits appartiennent à leurs propriétaires, et servent seulement à reconnaître les pièces.</p>
        <p>Tu es l’auteur d’un message repris ici et tu veux le corriger ou l’enlever&nbsp;? Écris à <a href="mailto:contact@seeworld.fr">contact@seeworld.fr</a>, c’est fait sans discuter.</p>
      </Partie>
      <Partie titre="Signaler un contenu">
        <p>Écris à <a href="mailto:contact@seeworld.fr">contact@seeworld.fr</a> avec l’adresse de la page et ce qui pose problème. Tu as une réponse, et la décision t’est expliquée.</p>
      </Partie>
      <Partie titre="Droits">
        <p>Le schéma du drone, les textes et le logo appartiennent à Tom Bigot. Demande avant de les réutiliser. Ces mentions suivent le droit français.</p>
        <p>Mises à jour le 26 décembre 2026.</p>
      </Partie>

    </PageLegale>
  );
}
