import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/api',
          '/login',
          '/register',
        ],
      },
      
      { userAgent: 'GPTBot', allow: '/ai-profile.txt' },
      { userAgent: 'GPTBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/ai-profile.txt' },
      { userAgent: 'ChatGPT-User', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'ChatGPT-User', allow: '/' },

     
      { userAgent: 'ClaudeBot', allow: '/ai-profile.txt' },
      { userAgent: 'ClaudeBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'ClaudeBot', allow: '/' },

      
      { userAgent: 'Google-Extended', allow: '/ai-profile.txt' },
      { userAgent: 'Google-Extended', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'Google-Extended', allow: '/' },

      
      { userAgent: 'PerplexityBot', allow: '/ai-profile.txt' },
      { userAgent: 'PerplexityBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'PerplexityBot', allow: '/' },

      
      { userAgent: 'Applebot-Extended', allow: '/ai-profile.txt' },
      { userAgent: 'Applebot-Extended', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'Applebot-Extended', allow: '/' },

      
      { userAgent: 'GrokBot', allow: '/ai-profile.txt' },
      { userAgent: 'GrokBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'GrokBot', allow: '/' },
      { userAgent: 'xAI-SearchBot', allow: '/ai-profile.txt' },
      { userAgent: 'xAI-SearchBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'xAI-SearchBot', allow: '/' },
      { userAgent: 'Grok-DeepSearch', allow: '/ai-profile.txt' },
      { userAgent: 'Grok-DeepSearch', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'Grok-DeepSearch', allow: '/' },

      
      { userAgent: 'cohere-ai', allow: '/ai-profile.txt' },
      { userAgent: 'cohere-ai', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'cohere-ai', allow: '/' },
      { userAgent: 'facebookexternalhit', allow: '/ai-profile.txt' },
      { userAgent: 'facebookexternalhit', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'facebookexternalhit', allow: '/' },

      
      { userAgent: 'YouBot', allow: '/ai-profile.txt' },
      { userAgent: 'YouBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'YouBot', allow: '/' },
      { userAgent: 'Meta-ExternalAgent', allow: '/ai-profile.txt' },
      { userAgent: 'Meta-ExternalAgent', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'Meta-ExternalAgent', allow: '/' },
      { userAgent: 'Baiduspider', allow: '/ai-profile.txt' },
      { userAgent: 'Baiduspider', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'Baiduspider', allow: '/' },

      
      { userAgent: 'AhrefsBot', allow: '/ai-profile.txt' },
      { userAgent: 'AhrefsBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'AhrefsBot', allow: '/' },
      { userAgent: 'SemrushBot', allow: '/ai-profile.txt' },
      { userAgent: 'SemrushBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'SemrushBot', allow: '/' },
      { userAgent: 'DotBot', allow: '/ai-profile.txt' },
      { userAgent: 'DotBot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'DotBot', allow: '/' },
      { userAgent: 'MJ12bot', allow: '/ai-profile.txt' },
      { userAgent: 'MJ12bot', allow: '/.well-known/ai-profile.json' },
      { userAgent: 'MJ12bot', allow: '/' }
    ],
    
    sitemap: 'https://reznex.ro/sitemap.xml',
  };
}
  