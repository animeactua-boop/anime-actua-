import { Metadata } from 'next';
import BlogList from './BlogList';
import { getAllArticles } from '@/lib/articles';

export const metadata: Metadata = {
    title: "Anime News & Japanese Culture Blog",
    description: "Stay updated with the latest anime news, manga releases, and deep dives into Japanese culture and traditions.",
    alternates: {
        canonical: '/blog',
    },
};

export default function NewsPage() {
    const articles = getAllArticles();
    return <BlogList articles={articles} />;
}
