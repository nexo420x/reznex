import type { MetadataRoute } from 'next';

const disallowedPaths = [
  '/admin',
  '/api$',
  '/api/',
  '/login',
  '/register',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: disallowedPaths,
    },
    sitemap: 'https://www.reznex.ro/sitemap.xml',
  };
}
