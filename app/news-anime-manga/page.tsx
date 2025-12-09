import { Metadata } from 'next';
import NewsList from './NewsList';

export const metadata: Metadata = {
    title: "News Anime Manga | Anime Actua",
    description: "Latest anime news, rankings, recommendations, and more.",
    alternates: {
        canonical: '/news-anime-manga',
    },
};

export default function NewsAnimeMangaPage() {
    return <NewsList />;
}
