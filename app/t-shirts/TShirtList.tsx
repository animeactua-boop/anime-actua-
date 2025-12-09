'use client';

import { tshirts } from '@/data/tshirts';
import Link from 'next/link';
import Image from 'next/image';
import Search from '@/components/Search';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function TShirtListContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

    const filteredTShirts = tshirts.filter((tshirt) => {
        const searchContent = `${tshirt.title} ${tshirt.description} ${tshirt.category} ${tshirt.keywords.join(' ')}`.toLowerCase();
        return searchContent.includes(query);
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-6">
                        Anime Apparel & T-Shirts
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
                        Wear your passion. Premium quality t-shirts and hoodies featuring iconic designs from the anime world.
                    </p>
                </div>

                <Search placeholder="Search t-shirts..." />

                {filteredTShirts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-xl text-slate-400">No t-shirts found matching "{query}"</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredTShirts.map((tshirt) => (
                            <div key={tshirt.id} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 group flex flex-col">
                                {/* Image Container */}
                                <div className="relative h-80 overflow-hidden bg-slate-800">
                                    <Image
                                        src={tshirt.coverUrl}
                                        alt={tshirt.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute top-4 right-4 bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                                        {tshirt.price}
                                    </div>
                                    <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-sm text-slate-300 text-xs font-medium px-3 py-1 rounded-full border border-slate-700">
                                        {tshirt.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors line-clamp-2">
                                        {tshirt.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm mb-4 flex-1 line-clamp-3">
                                        {tshirt.description}
                                    </p>

                                    {/* Rating */}
                                    {tshirt.rating && (
                                        <div className="flex items-center mb-4 text-sm">
                                            <div className="flex items-center text-yellow-400 mr-2">
                                                <span className="font-bold mr-1">{tshirt.rating}</span>
                                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                                </svg>
                                            </div>
                                            <span className="text-slate-500">({tshirt.reviews?.toLocaleString()} reviews)</span>
                                        </div>
                                    )}

                                    {/* Call to Action */}
                                    <Link
                                        href={`/t-shirts/${tshirt.slug}`}
                                        className="w-full block text-center bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold py-3 rounded-lg transition-all duration-300 transform group-hover:translate-y-[-2px]"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function TShirtList() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 text-center">Loading...</div>}>
            <TShirtListContent />
        </Suspense>
    );
}
