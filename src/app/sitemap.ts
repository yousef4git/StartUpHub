import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://startuphubruh.sa';
  const currentDate = new Date();

  const locales = ['ar', 'en'];
  const routes = [
    '',
    '/memberships',
    '/offices',
    '/rooms',
    '/events',
    '/community',
    '/partners',
    '/contact',
    '/photos',
    '/mazaya',
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  locales.forEach((locale) => {
    routes.forEach((route) => {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: currentDate,
        changeFrequency: route.includes('/events') ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : 0.8,
      });
    });
  });

  return sitemap;
}

