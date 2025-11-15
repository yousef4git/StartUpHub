import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'StartUpHubRuh - Startup Hub Riyadh',
    short_name: 'StartUpHubRuh',
    description: 'A modern coworking space for entrepreneurs and startups in Riyadh',
    start_url: '/ar',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1a5f7a',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

