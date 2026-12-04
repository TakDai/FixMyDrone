import type { Metadata } from 'next';
import { DiagnosticWorkflow } from '@/components/DiagnosticWorkflow';
import { DIAGNOSTIC_PAGES, SITE_URL } from '@/lib/seo';

export function generateStaticParams() {
  return Object.keys(DIAGNOSTIC_PAGES).map((componentId) => ({ componentId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ componentId: string }>;
}): Promise<Metadata> {
  const { componentId } = await params;
  const page = DIAGNOSTIC_PAGES[componentId];
  if (!page) return {};
  const title = `Panne ${page.name} drone FPV : diagnostic et solutions`;
  const description = `Diagnostic pas à pas des pannes ${page.name.toLowerCase()} sur drone FPV : ${page.keywords}. Causes, tests et réparations sur FixMyDrone.fr.`;
  const path = `/diagnostic/${page.canonical || componentId}/`;
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: page.canonical ? { index: false, follow: true } : undefined,
    openGraph: { title, description, url: path, type: 'article', images: '/opengraph-image.png' },
    twitter: { title, description, images: '/opengraph-image.png' },
  };
}

export default async function DiagnosticPage({
  params,
}: {
  params: Promise<{ componentId: string }>;
}) {
  const { componentId } = await params;
  const page = DIAGNOSTIC_PAGES[componentId];
  const jsonLd = page && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FixMyDrone.fr', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: `Diagnostic ${page.name}`, item: `${SITE_URL}/diagnostic/${page.canonical || componentId}/` },
    ],
  };
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <DiagnosticWorkflow componentId={componentId} />
    </>
  );
}
