import Link from 'next/link';
import Image from 'next/image';
import { articles } from '@/data/articles';
import { products } from '@/data/products';
import { ebooks } from '@/data/ebooks';
import { videos } from '@/data/videos';
import TranslatorClient from '@/components/TranslatorClient';

interface RecommendationItem {
    type: 'Article' | 'Product' | 'Ebook' | 'Video';
    title: string;
    image: string;
    url: string;
    description: string;
}

interface RecommendationsProps {
    currentSlug?: string;
}

export default function Recommendations({ currentSlug }: RecommendationsProps) {
    // Helper to get random items
    const getRandomItems = (items: any[], count: number, type: 'Article' | 'Product' | 'Ebook' | 'Video', urlPrefix: string, imageKey: string, descKey: string) => {
        const mapped = items
            .filter(item => !item?.slug?.includes(currentSlug || 'xxxxx'))
            .map(item => {
                // Determine URL: Use item.url if it exists and is absolute (for Videos), 
                // otherwise construct from slug (for Articles, Products, Ebooks)
                const itemUrl = (item.url && typeof item.url === 'string' && item.url.startsWith('http'))
                    ? item.url
                    : `${urlPrefix}/${item.slug}`;

                return {
                    type,
                    title: item.title,
                    image: item[imageKey],
                    url: itemUrl,
                    description: (item[descKey] || '').substring(0, 80) + '...'
                };
            });

        return mapped.sort(() => 0.5 - Math.random()).slice(0, count);
    };

    // Get 3 of each (Total 12 items)
    const selectedArticles = getRandomItems(articles, 3, 'Article', '/blog', 'imageUrl', 'excerpt');
    const selectedProducts = getRandomItems(products, 3, 'Product', '/products', 'coverUrl', 'description');
    const selectedEbooks = getRandomItems(ebooks, 3, 'Ebook', '/ebooks', 'coverUrl', 'description');
    const selectedVideos = getRandomItems(videos, 3, 'Video', '', 'thumbnail', 'description');

    const recommendedItems: RecommendationItem[] = [
        ...selectedArticles,
        ...selectedProducts,
        ...selectedEbooks,
        ...selectedVideos
    ];

    if (recommendedItems.length === 0) return null;

    return (
        <section className="py-12 bg-slate-900 border-t border-slate-800 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Translator Component */}
                <div className="mb-16 border-b border-slate-700 pb-12">
                    <TranslatorClient initialMode="en-ja" />
                </div>

                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-white">
                        You May Also <span className="text-red-500">Like</span>
                    </h2>
                    <Link href="/blog" className="text-sm text-red-400 hover:text-red-300 transition-colors">
                        View All Content &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendedItems.map((item, idx) => (
                        <Link
                            key={`${item.url}-${idx}`}
                            href={item.url}
                            target={item.type === 'Video' && item.url.startsWith('http') ? '_blank' : undefined}
                            className="group block bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-red-500 transition-all hover:shadow-lg hover:shadow-red-500/10 flex flex-col h-full"
                        >
                            <div className="aspect-video relative overflow-hidden shrink-0">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-sm text-xs font-bold text-white px-2 py-1 rounded border border-slate-700">
                                    {item.type}
                                </div>
                            </div>
                            <div className="p-4 flex flex-col flex-grow">
                                <h3 className="text-base font-bold text-white mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-gray-400 line-clamp-3 mt-auto">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
