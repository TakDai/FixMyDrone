import { MetadataRoute } from 'next';
import { DIAGNOSTIC_DEFINITIONS } from '@/data/diagnosticKnowledgeBase';

export const dynamic = 'force-static';

// Uniquement de vraies URL indexables : les ancres (#forum…) sont ignorées
// par Google, et /compte/ ou /forum/post/ n'ont pas de contenu propre.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://fixmydrone.fr';
  // Date du dernier changement publié (fournie par la mise en ligne), et non l'heure de construction.
  const lastModified = new Date(process.env.DATE_VERSION ?? Date.now());

  const pages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/catalogue/`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/forum/`, lastModified, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/drone/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/specs/`, lastModified, changeFrequency: 'weekly', priority: 0.6 },
  ];

  const diagnostics: MetadataRoute.Sitemap = Object.keys(DIAGNOSTIC_DEFINITIONS).map((id) => ({
    url: `${baseUrl}/diagnostic/${id}/`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...pages, ...diagnostics];
}
