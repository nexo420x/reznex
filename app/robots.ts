import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin',      
        '/admin/',     
        '/api/',       
        '/login',      
        '/register',   
      ],
    },
    sitemap: 'https://reznex.ro/sitemap.xml',
  };
}