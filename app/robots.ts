import type { MetadataRoute } from 'next';

const disallowedPaths = [
  '/admin',
  '/api',
  '/login',
  '/register',
];

const aiAndSeoBots = [
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Google-Extended',
  'PerplexityBot',
  'Applebot-Extended',
  'GrokBot',
  'xAI-SearchBot',
  'Grok-DeepSearch',
  'cohere-ai',
  'facebookexternalhit',
  'YouBot',
  'Meta-ExternalAgent',
  'Baiduspider',
  'AhrefsBot',
  'SemrushBot',
  'DotBot',
  'MJ12bot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowedPaths,
      },

      
      ...aiAndSeoBots.map((userAgent) => ({
        userAgent,
        allow: [
          '/',
          '/ai-profile.txt',
          '/.well-known/ai-profile.json',
        ],
        disallow: disallowedPaths,
      })),
    ],

    sitemap: 'https://www.reznex.ro/sitemap.xml',
  };
}