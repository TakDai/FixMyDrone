import type { Metadata } from 'next';
import { PageLegale, Partie } from '@/components/PageLegale';

export const metadata: Metadata = {
  title: 'Conditions d’utilisation | FixMyDrone',
  description: 'Les règles de fixmydrone.fr : un service gratuit, des conseils à vérifier et la sécurité avant de voler.',
  alternates: { canonical: '/cgu/' },
};

export default function Page() {
  return (
    <PageLegale titre="Conditions d’utilisation" chapo="Le site est gratuit. Les réparations, c’est toi qui les fais.">
      <Partie titre="Le service">
        <p>FixMyDrone aide à trouver une panne de drone FPV. Il est gratuit, fourni tel quel, et peut changer ou s’arrêter.</p>
      </Partie>
      <Partie titre="Avant de réparer">
        <p>Une batterie LiPo peut prendre feu, une hélice coupe. Enlève les hélices, débranche la batterie avant de souder, et utilise un limiteur de courant au premier branchement.</p>
        <p>Les fiches résument l’expérience d’autres pilotes. Elles peuvent se tromper ou ne pas correspondre à ta pièce&nbsp;: vérifie avec la notice du fabricant. Dans la limite de la loi, l’éditeur n’est pas responsable d’une réparation ratée.</p>
      </Partie>
      <Partie titre="Avant de voler">
        <p>Tu restes responsable de ton vol, de ton enregistrement et du respect des règles de l’aviation civile. Elles sont sur <a href="https://www.ecologie.gouv.fr/politiques-publiques/drones-aeronefs-telepilotes">le site du ministère</a>.</p>
      </Partie>
      <Partie titre="Droit applicable">
        <p>Ces conditions suivent le droit français. En cas de désaccord, on cherche d’abord une solution à l’amiable.</p>
        <p>Mises à jour le 26 décembre 2026.</p>
      </Partie>

    </PageLegale>
  );
}
