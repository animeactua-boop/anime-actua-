'use client';

import { getAllArticles } from '@/lib/articles';
import AdSense from '@/components/AdSense';
import Search from '@/components/Search';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Image from 'next/image';

// We need to fetch articles on the server or pass them as props, but since getAllArticles imports from data file, it's fine to use in Client Component if the data is static.
// However, getAllArticles might be using 'fs' or something if it reads files?
// Let's check getAllArticles. If it reads files, we can't use it in Client Component.
// But wait, the previous code imported it in a Server Component.
// I should check lib/articles.ts first.

// Assuming it's safe for now, or I will pass it as props from the Server Component.
// Actually, passing as props is safer and better practice.

import { Article } from '@/data/articles';

function BlogListContent({ initialArticles }: { initialArticles: Article[] }) {
    const searchParams = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

    const filteredArticles = initialArticles.filter((article) => {
        const searchContent = `${article.title} ${article.excerpt} ${article.keywords.join(' ')}`.toLowerCase();
        return searchContent.includes(query);
    });

    return (
        <div className="w-full">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                    Anime & Culture <span className="text-red-500">News</span>
                </h1>
                <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                    Latest updates on anime, manga, and deep dives into Japanese culture.
                </p>
            </div>

            <Search placeholder="Search articles..." />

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
                                <a href={`/blog/${article.slug}`} className="text-red-500 font-medium hover:text-red-400 transition-colors flex items-center text-sm">
                                    Read Article
                                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function BlogList({ articles }: { articles: Article[] }) {
    return (
        <Suspense fallback={<div className="w-full text-center py-12 text-gray-400">Loading...</div>}>
            <BlogListContent initialArticles={articles} />
        </Suspense>
    );
}
