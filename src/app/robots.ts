import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Espace personnel : rien à indexer
      disallow: ['/compte/'],
    },
    sitemap: 'https://fixmydrone.fr/sitemap.xml',
  };
}
