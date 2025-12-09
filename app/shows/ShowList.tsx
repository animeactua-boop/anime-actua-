'use client';

import { shows } from '@/data/shows';
import Link from 'next/link';
import Image from 'next/image';
import Search from '@/components/Search';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ShowListContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

    const filteredShows = shows.filter((show) => {
        const searchContent = `${show.title} ${show.synopsis} ${show.tags.join(' ')}`.toLowerCase();
        return searchContent.includes(query);
    });

    return (
        <div className="w-full">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                    Featured <span className="text-red-500">Shows</span>
                </h1>
                <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                    Learn Japanese from the best anime series. Curated for language learners.
                </p>
            </div>

            <Search placeholder="Search shows..." />

            {filteredShows.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-xl text-gray-400">No shows found matching "{query}"</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredShows.map((show) => (
                        <div key={show.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col h-full border border-slate-700 hover:border-red-500/50 transition-colors group">
                            <div className="flex h-full">
                                <Link href={`/shows/${show.slug}`} className="w-1/3 relative overflow-hidden block">
                                    <Image
                                        src={show.image}
                                        alt={show.title}
                                        fill
                                        className="object-cover absolute inset-0 group-hover:scale-110 transition-transform duration-300"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 300px"
                                        referrerPolicy="no-referrer"
                                    />
                                </Link>
                                <div className="w-2/3 p-5 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <Link href={`/shows/${show.slug}`} className="text-xl font-bold text-white leading-tight group-hover:text-red-400 transition-colors hover:underline">
                                            {show.title}
                                        </Link>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-3">
                                        <span className={`text-xs px-2 py-1 rounded-full font-medium
                        ${show.difficulty === 'Beginner' ? 'bg-green-900/50 text-green-400' :
                                                show.difficulty === 'Intermediate' ? 'bg-yellow-900/50 text-yellow-400' :
                                                    'bg-red-900/50 text-red-400'}`}>
                                            {show.difficulty}
                                        </span>
                                        <span className="text-xs px-2 py-1 rounded-full bg-slate-700 text-slate-300">
                                            {show.episodes > 0 ? `${show.episodes} Eps` : 'Ongoing'}
                                        </span>
                                    </div>

                                    <p className="text-sm text-gray-400 mb-4 line-clamp-3 flex-grow">
                                        {show.synopsis}
                                    </p>

                                    <div className="mt-auto">
                                        <div className="flex flex-wrap gap-1 mb-4">
                                            {show.tags.map(tag => (
                                                <span key={tag} className="text-[10px] uppercase tracking-wider text-slate-500 border border-slate-700 px-1.5 py-0.5 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Link
                                                href={`/shows/${show.slug}`}
                                                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors text-sm block text-center"
                                            >
                                                View Details
                                            </Link>
                                            {show.articleLink && (
                                                <Link
                                                    href={show.articleLink}
                                                    className="block text-center text-xs text-slate-400 hover:text-white transition-colors group/link py-1"
                                                >
                                                    Read related article <span className="inline-block transition-transform group-hover/link:translate-x-1">→</span>
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function ShowList() {
    return (
        <Suspense fallback={<div className="w-full text-center py-12 text-gray-400">Loading...</div>}>
            <ShowListContent />
        </Suspense>
    );
}
