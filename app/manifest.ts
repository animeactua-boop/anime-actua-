import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Anime Actua',
        short_name: 'Anime Actua',
        description: 'Your daily source for anime news, Japanese lessons, and tools.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0f172a',
        theme_color: '#dc2626',
        icons: [
            {
                src: '/icon.png',
                sizes: 'any',
                type: 'image/png',
            },
        ],
    };
}
