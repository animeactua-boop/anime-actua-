import { Metadata } from 'next';
import EbookList from './EbookList';

export const metadata: Metadata = {
    title: 'Best Anime Ebooks & Manga Guides | Anime Actua',
    description: 'Discover the best anime ebooks, manga guides, and digital art tutorials. Learn to draw anime, master Japanese, and explore the otaku culture.',
    keywords: ['anime ebooks', 'manga guides', 'learn to draw anime', 'digital manga', 'anime art tutorials', 'buy manga online'],
};

export default function EbooksPage() {
    return <EbookList />;
}
