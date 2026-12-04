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

// Plusieurs URL (motor, tango, antenna-rx…) affichent le même diagnostic :
// la balise canonical pointe vers l'URL principale pour éviter le contenu dupliqué.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ componentId: string }>;
}): Promise<Metadata> {
  const { componentId } = await params;
  const def = getDiagnosticDefinition(componentId);
  const title = `Panne ${def.componentName} drone FPV : diagnostic et solutions | FixMyDrone`;
  const description =
    def.description.length > 158
      ? `${def.description.slice(0, 155).replace(/\s+\S*$/, '')}…`
      : def.description;
  const url = `/diagnostic/${def.id}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', images: ['/figma-home.png'] },
  };
}

export default async function DiagnosticPage({
  params,
}: {
  params: Promise<{ componentId: string }>;
}) {
  const { componentId } = await params;
  return <DiagnosticWorkflow componentId={componentId} />;
}
