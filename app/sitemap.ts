import type { MetadataRoute } from 'next';

const BASE_URL = 'https://theignitefitness.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/branches',
    '/branches/malmaddi',
    '/branches/gandhinagar',
    '/concept',
    '/facilities',
    '/classes',
    '/membership',
    '/trainers',
    '/achievements',
    '/gallery',
    '/contact',
    '/privacy',
    '/terms',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/branches') || route === '/membership' ? 0.8 : 0.6,
  }));
}
