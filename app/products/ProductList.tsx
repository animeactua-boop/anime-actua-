'use client';

import { products } from '@/data/products';
import Link from 'next/link';
import AdSense from '@/components/AdSense';
import Search from '@/components/Search';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Image from 'next/image';

function ProductListContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

    const filteredProducts = products.filter((product) => {
        const searchContent = `${product.title} ${product.description} ${product.category} ${product.keywords.join(' ')}`.toLowerCase();
        return searchContent.includes(query);
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent mb-6">
                        Anime Figures & Merch
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
                        Discover premium figures, collectibles, and accessories from your favorite anime series. Curated for quality and authenticity.
                    </p>
                </div>

                <Search placeholder="Search products..." />

                <div className="my-8">
                    <AdSense
                        client="ca-pub-8209081290130316"
                        slot="6674582341"
                        style={{ display: 'block', textAlign: 'center' }}
                        layout="in-article"
                        format="fluid"
                    />
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-xl text-slate-400">No products found matching "{query}"</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-pink-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/10 group flex flex-col">
                                {/* Image Container */}
                                <div className="relative h-64 overflow-hidden bg-slate-800">
                                    <Image
                                        src={product.coverUrl}
                                        alt={product.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute top-4 right-4 bg-pink-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                                        {product.price}
                                    </div>
                                    <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-sm text-slate-300 text-xs font-medium px-3 py-1 rounded-full border border-slate-700">
                                        {product.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-400 transition-colors">
                                        {product.title}
                                    </h3>
                                    <p className="text-slate-400 text-sm mb-4 flex-1">
                                        {product.description}
                                    </p>

                                    {/* Rating */}
                                    {product.rating && (
                                        <div className="flex items-center mb-4 text-sm">
                                            <div className="flex items-center text-yellow-400 mr-2">
                                                <span className="font-bold mr-1">{product.rating}</span>
                                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                                </svg>
                                            </div>
                                            <span className="text-slate-500">({product.reviews?.toLocaleString()} reviews)</span>
                                        </div>
                                    )}

                                    {/* Keywords/Tags */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {product.keywords.slice(0, 3).map((keyword, index) => (
                                            <span key={index} className="text-xs text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                                                #{keyword}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Call to Action */}
                                    <Link
                                        href={`/products/${product.slug}`}
                                        className="w-full block text-center bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white font-bold py-3 rounded-lg transition-all duration-300 transform group-hover:translate-y-[-2px]"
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

export default function ProductList() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 text-center">Loading...</div>}>
            <ProductListContent />
        </Suspense>
    );
}
