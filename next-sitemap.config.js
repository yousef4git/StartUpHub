/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://startuphubruh.sa',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/admin/*', '/api/*', '/auth/*'],
  alternateRefs: [
    {
      href: 'https://startuphubruh.sa/ar',
      hreflang: 'ar',
    },
    {
      href: 'https://startuphubruh.sa/en',
      hreflang: 'en',
    },
    {
      href: 'https://startuphubruh.sa/ar',
      hreflang: 'x-default',
    },
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/auth'],
      },
    ],
    additionalSitemaps: [],
  },
  transform: async (config, path) => {
    // Add locale prefix to all paths
    return {
      loc: path,
      changefreq: path.includes('/events') ? 'daily' : 'weekly',
      priority: path === '/' || path === '/ar' || path === '/en' ? 1.0 : 0.7,
      lastmod: new Date().toISOString(),
    };
  },
};

