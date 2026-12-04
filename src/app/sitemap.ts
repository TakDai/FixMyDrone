import { MetadataRoute } from 'next';
import { DIAGNOSTIC_PAGES, SITE_URL, STATIC_PAGES } from '@/lib/seo';

export const dynamic = 'force-static';

// Uniquement de vraies adresses : Google ignore les ancres (#forum, #catalogue…).
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...STATIC_PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...Object.entries(DIAGNOSTIC_PAGES)
      .filter(([, p]) => !p.canonical)
      .map(([id]) => ({ url: `${SITE_URL}/diagnostic/${id}/`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
