import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Best Time to Visit Japan: Season by Season Guide (2025) | Anime Actua",
    description: "When is the best time to visit Japan? We analyze weather, cherry blossom forecasts, autumn leaves, and crowd levels for every month.",
    keywords: ["Best time to visit Japan", "Japan Weather", "Cherry Blossom Forecast 2025", "Autumn Leaves Japan", "Japan Seasons"],
};

export default function BestTimeGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-pink-500">Best Time to Visit</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Planning Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Best Time to Visit Japan: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-600">
                        Season by Season
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Japan has four distinct seasons, each with its own magic. Whether you want to see the Sakura (Cherry Blossoms) or ski in Hokkaido, timing is everything.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Weather Data
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        10 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'spring', title: '1. Spring (Sakura Season)' },
                        { id: 'summer', title: '2. Summer (Festivals)' },
                        { id: 'autumn', title: '3. Autumn (Koyo)' },
                        { id: 'winter', title: '4. Winter (Snow)' },
                        { id: 'verdict', title: '5. The Verdict' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-pink-400 hover:text-pink-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                                    {item.title.split('.')[0]}
                                </span>
                                {item.title.split('. ')[1]}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Content */}
            <div className="prose prose-lg prose-invert max-w-none space-y-16">

                {/* Chapter 1 */}
                <section id="spring">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">01.</span> Spring (March - May)
                    </h2>
                    <div className="bg-pink-900/20 p-6 rounded-xl border border-pink-900/50 mb-6">
                        <strong className="text-pink-400 block mb-1">Highlight: Cherry Blossoms (Sakura)</strong>
                        <p className="text-gray-300">The most famous time to visit. The whole country turns pink.</p>
                    </div>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Weather:** Pleasant (10°C - 20°C). Light jacket needed.</li>
                        <li>**Crowds:** EXTREME. Book hotels 6 months in advance.</li>
                        <li>**Best Spots:** Ueno Park (Tokyo), Philosopher's Path (Kyoto), Himeji Castle.</li>
                    </ul>
                </section>

                {/* Chapter 2 */}
                <section id="summer">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">02.</span> Summer (June - August)
                    </h2>
                    <div className="bg-orange-900/20 p-6 rounded-xl border border-orange-900/50 mb-6">
                        <strong className="text-orange-400 block mb-1">Highlight: Matsuri (Festivals) & Fireworks</strong>
                        <p className="text-gray-300">Vibrant street festivals, yukata, and amazing food stalls.</p>
                    </div>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Weather:** HOT and HUMID (30°C - 35°C). June is rainy season (Tsuyu).</li>
                        <li>**Crowds:** High.</li>
                        <li>**Best Spots:** Gion Matsuri (Kyoto), Sumidagawa Fireworks (Tokyo), Mt. Fuji (Climbing season).</li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="autumn">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">03.</span> Autumn (September - November)
                    </h2>
                    <div className="bg-red-900/20 p-6 rounded-xl border border-red-900/50 mb-6">
                        <strong className="text-red-400 block mb-1">Highlight: Autumn Leaves (Koyo)</strong>
                        <p className="text-gray-300">Many argue this is actually the best time. Beautiful red and orange leaves.</p>
                    </div>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Weather:** Perfect (15°C - 25°C). Crisp and clear.</li>
                        <li>**Crowds:** High, especially in Kyoto.</li>
                        <li>**Best Spots:** Kiyomizudera (Kyoto), Nikko, Arashiyama.</li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="winter">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">04.</span> Winter (December - February)
                    </h2>
                    <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-900/50 mb-6">
                        <strong className="text-blue-400 block mb-1">Highlight: Snow & Illuminations</strong>
                        <p className="text-gray-300">Magical winter lights and world-class skiing.</p>
                    </div>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Weather:** Cold (0°C - 10°C in Tokyo, freezing in North).</li>
                        <li>**Crowds:** Low (except New Year's). Cheaper hotels!</li>
                        <li>**Best Spots:** Niseko (Skiing), Sapporo Snow Festival, Shirakawa-go.</li>
                    </ul>
                </section>

                {/* Chapter 5 */}
                <section id="verdict">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">05.</span> The Verdict
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Best Overall</h3>
                            <p className="text-pink-400 font-bold text-2xl">Late November</p>
                            <p className="text-gray-400 mt-2">Beautiful autumn colors, dry weather, slightly fewer crowds than Sakura season.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Best Budget</h3>
                            <p className="text-blue-400 font-bold text-2xl">Mid-January</p>
                            <p className="text-gray-400 mt-2">Lowest flight and hotel prices. Just bring a warm coat.</p>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-pink-900/50 to-slate-900 rounded-2xl p-8 text-center border border-pink-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Book Your Flight</h3>
                    <p className="text-gray-400 mb-6">
                        There is no "bad" time to visit Japan. Just different experiences.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
