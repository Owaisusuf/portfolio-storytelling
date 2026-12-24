import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/websasta', '/resume', '/websasta/privacy', '/websasta/terms'],
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://owaisism.in/sitemap.xml',
  };
}
