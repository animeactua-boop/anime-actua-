import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { animeWords } from '@/lib/dictionary-data';

// 1. This function tells Next.js EXACTLY which pages to build at compile time
export async function generateStaticParams() {
    return animeWords.map((item) => ({
        slug: item.slug,
    }));
}

// 2. This creates the SEO Metadata for Google (Title & Description)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const data = animeWords.find((item) => item.slug === slug);
    if (!data) return { title: 'Word Not Found' };

    return {
        title: `What does ${data.word} mean in Anime? | AnimeActua Dictionary`,
        description: `Learn the true meaning of ${data.word} from ${data.anime || 'anime'}. Understand anime Japanese without subtitles.`,
    };
}

// 3. The Actual Page Design (Adapted for Next.js 15 & Dark Mode)
export default async function DictionaryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const data = animeWords.find((item) => item.slug === slug);

    if (!data) {
        return <div>Word not found</div>;
    }

    return (
        <div className="min-h-screen bg-slate-900 py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* Breadcrumb */}
                <nav className="flex mb-8 text-gray-400 text-sm">
                    <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/dictionary" className="hover:text-red-500 transition-colors">Dictionary</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white truncate">{data.word}</span>
                </nav>

                {/* --- HEADER --- */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-400">{data.word}</h1>
                    <p className="text-xl md:text-2xl text-gray-300">
                        Meaning: <span className="font-bold text-white">{data.translation}</span>
                    </p>
                </div>

                {/* --- CONTENT --- */}
                <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl mb-10">
                    <h2 className="text-2xl font-bold mb-4 text-white">Detailed Explanation</h2>
                    <p className="mb-6 text-lg text-gray-300 leading-relaxed">{data.meaning}</p>

                    {data.anime && (
                        <div className="mt-8 pt-6 border-t border-slate-700">
                            <h3 className="text-xl font-semibold text-blue-300 mb-2">Anime Example:</h3>
                            <p className="text-gray-400 italic mb-3">From: <span className="text-white not-italic font-medium">{data.anime}</span></p>
                            {data.word && (
                                <blockquote className="border-l-4 border-blue-500 pl-6 py-2 bg-slate-900/50 rounded-r-lg italic text-lg text-gray-200">
                                    "{data.translation}"
                                </blockquote>
                            )}
                        </div>
                    )}
                </div>

                {/* --- THE MONEY SECTION (Affiliate Hook) --- */}
                <div className="bg-gradient-to-br from-yellow-900/40 to-slate-800 p-8 rounded-2xl border border-yellow-700/50 text-center shadow-lg transform hover:scale-[1.01] transition-all">
                    <h3 className="text-2xl md:text-3xl font-bold text-red-500 mb-3">
                        Want to understand {data.anime || "Anime"} without subtitles?
                    </h3>
                    <p className="mb-6 text-gray-300 text-lg max-w-2xl mx-auto">
                        Don't just watch anime, <strong className="text-white">live it</strong>. Learn the 100 most common Japanese phrases in our exclusive guide.
                    </p>
                    <a
                        href="/ebooks"
                        className="inline-block bg-red-600 text-white font-bold py-4 px-10 rounded-full hover:bg-red-700 hover:shadow-red-900/30 hover:shadow-xl transition-all text-lg"
                    >
                        Download Japanese Ebook Now
                    </a>
                </div>

                {/* Otaku Recommendation (Monetization) - PRO VERSION */}
                {data.amazonLink && (
                    <div className="mt-12 bg-slate-800/50 rounded-xl p-6 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-slate-600 transition-colors">
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
                                <span className="text-yellow-500">★</span>
                                Anime Merch Recommendation
                            </h3>
                            <p className="text-sm text-gray-400 mt-1">
                                Love <span className="text-gray-300 font-medium">{data.anime || "this anime"}</span>? Check out official gear.
                            </p>
                        </div>

                        <a
                            href={data.amazonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#FF9900] hover:bg-[#FFAD33] text-black font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 whitespace-nowrap transform group-hover:scale-105"
                        >
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                                <path d="M13.7 18.5h-2.4v-2.4h2.4v2.4zm-2.4-4.8c0-1.3 1-2.4 2.4-2.4s2.4 1.1 2.4 2.4v1.2h-4.8v-1.2zm8.5-4h-2.4v1.2h-1.2c-1.3 0-2.4 1.1-2.4 2.4v8.5h-1.2V11c0-1.3-1.1-2.4-2.4-2.4H8.4c-1.3 0-2.4 1.1-2.4 2.4v8.5H4.8V2.1h13.3v7.6h1.7V2.1h2.4v7.6h-2.4z M20 21.8H4v-1.2h16v1.2zm0-3.6H4v-1.2h16v1.2zm0-3.6H4v-1.2h16v1.2z" />
                            </svg>
                            View on Amazon
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}

