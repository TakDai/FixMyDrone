import type { Metadata } from 'next';
import { DiagnosticWorkflow } from '@/components/DiagnosticWorkflow';
import { getDiagnosticDefinition } from '@/data/diagnosticKnowledgeBase';

export function generateStaticParams() {
  return [
    { componentId: 'motors' },
    { componentId: 'motor' },
    { componentId: 'fc' },
    { componentId: 'esc' },
    { componentId: 'frame' },
    { componentId: 'cam' },
    { componentId: 'vtx' },
    { componentId: 'gps' },
    { componentId: 'rx' },
    { componentId: 'antenna-rx' },
    { componentId: 'antenna-vtx' },
    { componentId: 'vifly' },
    { componentId: 'lipo' },
    { componentId: 'goggle' },
    { componentId: 'radio' },
    { componentId: 'tango' },
    { componentId: 'configurator' },
    { componentId: 'betaflight' },
  ];
}

// Ce que tape un pilote en panne, en moins de 60 signes avec le nom du site.
const TITRES: Record<string, string> = {
  motors: 'Moteur FPV en panne : à-coups, chauffe, bruit',
  esc: 'ESC de drone FPV en panne : test et réparation',
  fc: 'Contrôleur de vol FPV en panne : que faire',
  vtx: 'VTX sans image : panne vidéo de drone FPV',
  rx: 'Récepteur ExpressLRS qui ne se connecte pas',
  goggle: 'Lunettes FPV sans image : diagnostic',
  radio: 'Radiocommande FPV en panne : diagnostic',
  configurator: 'Betaflight ne détecte pas le drone : que faire',
  gps: 'GPS de drone FPV sans satellite : que faire',
  cam: 'Caméra FPV en panne : image noire ou floue',
  lipo: 'Batterie LiPo gonflée ou faible : que faire',
  frame: 'Châssis et hélices FPV : vibrations, casse',
};

// Plusieurs URL (motor, tango, antenna-rx…) affichent le même diagnostic :
// la balise canonical pointe vers l'URL principale pour éviter le contenu dupliqué.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ componentId: string }>;
}): Promise<Metadata> {
  const { componentId } = await params;
  const def = getDiagnosticDefinition(componentId);
  const title = `${TITRES[def.id] ?? `Panne ${def.componentName}`} | FixMyDrone`;
  const description =
    def.description.length > 158
      ? `${def.description.slice(0, 155).replace(/\s+\S*$/, '')}…`
      : def.description;
  const url = `/diagnostic/${def.id}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', siteName: 'FixMyDrone.fr', locale: 'fr_FR', images: [{ url: '/og-fixmydrone.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-fixmydrone.png'] },
  };
}

export default async function DiagnosticPage({
  params,
}: {
  params: Promise<{ componentId: string }>;
}) {
  const { componentId } = await params;
  const def = getDiagnosticDefinition(componentId);
  // Fil d'Ariane affiché par Google sous le titre du résultat
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FixMyDrone.fr', item: 'https://fixmydrone.fr/' },
      { '@type': 'ListItem', position: 2, name: `Diagnostic ${def.componentName}`, item: `https://fixmydrone.fr/diagnostic/${def.id}/` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DiagnosticWorkflow componentId={componentId} />
    </>
  );
}
