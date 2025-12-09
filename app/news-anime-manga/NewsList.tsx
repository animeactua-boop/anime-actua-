'use client';

import { animeNewsArticles } from '@/data/anime-news';
import Link from 'next/link';
import AdSense from '@/components/AdSense';
import NewsSearch from '@/components/NewsSearch';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Image from 'next/image';

function NewsListContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

    const filteredArticles = animeNewsArticles.filter((article) => {
        if (!query) return true;
        const searchContent = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase();
        return searchContent.includes(query);
    });

    return (
        <div className="w-full">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                    News <span className="text-red-500">Anime Manga</span>
                </h1>
                <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                    Your source for the best anime rankings, recommendations, and news.
                </p>
            </div>

            <NewsSearch />

            <div className="my-8">
                <AdSense
                    client="ca-pub-8209081290130316"
                    slot="6674582341"
                    style={{ display: 'block', textAlign: 'center' }}
                    layout="in-article"
                    format="fluid"
                />
            </div>

            {filteredArticles.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-xl text-gray-400">No articles found matching "{query}"</p>
                </div>
            ) : (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {filteredArticles.map((article) => (
                        <div key={article.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-red-500 transition-all shadow-lg group">
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={article.imageUrl}
                                    alt={article.title}
                                    fill
                                    className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {article.category}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="text-sm text-gray-400 mb-2">{article.date}</div>
                                <h2 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors line-clamp-2">
                                    {article.title}
                                </h2>
                                <p className="text-gray-400 mb-4 line-clamp-3 text-sm">
                                    {article.excerpt}
                                </p>
                                <Link href={`/news-anime-manga/${article.slug}`} className="text-red-500 font-medium hover:text-red-400 transition-colors flex items-center text-sm">
                                    Read Article
                                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function NewsList() {
    return (
        <Suspense fallback={<div className="w-full text-center py-12 text-gray-400">Loading...</div>}>
            <NewsListContent />
        </Suspense>
    );
}
