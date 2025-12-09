import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Tokyo Travel Guide: Beyond the Tourist Spots | Anime Actua",
    description: "Discover hidden gems, best ramen shops, and cultural experiences in Japan's bustling capital.",
};

export default function TokyoTravelGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-purple-500">Tokyo Travel</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Travel Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Tokyo Travel Guide: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
                        Beyond the Tourist Spots
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Tokyo is a city of infinite layers. This guide takes you beyond Shibuya Crossing and Tokyo Tower to discover the real soul of the city.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: 2025 Edition
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        20 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'transport', title: '1. Getting Around' },
                        { id: 'neighborhoods', title: '2. Neighborhood Guide' },
                        { id: 'food', title: '3. Food Guide' },
                        { id: 'hidden', title: '4. Hidden Gems' },
                        { id: 'daytrips', title: '5. Day Trips' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-purple-400 hover:text-purple-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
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
                <section id="transport">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-purple-500 mr-4">01.</span> Getting Around
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Tokyo's train system is the best in the world. But it can be confusing.
                    </p>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-2">The IC Card (Suica / Pasmo)</h3>
                        <p className="text-gray-400">
                            Do NOT buy individual tickets. Get a Welcome Suica or Pasmo Passport at the airport. Tap in, tap out. Works on trains, buses, and even vending machines.
                        </p>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="neighborhoods">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-purple-500 mr-4">02.</span> Neighborhood Guide
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Shibuya</h3>
                            <p className="text-gray-400">Youth culture, fashion, and THAT crossing. Visit Shibuya Sky for the best view.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Akihabara</h3>
                            <p className="text-gray-400">Otaku heaven. Anime figures, maid cafes, and retro games.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Shimokitazawa</h3>
                            <p className="text-gray-400">Hipster vibes. Vintage clothing stores, live music houses, and curry.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Asakusa</h3>
                            <p className="text-gray-400">Old Tokyo. Senso-ji Temple and traditional street food.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="food">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-purple-500 mr-4">03.</span> Food Guide
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Tokyo has more Michelin stars than any other city. But the cheap food is just as good.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <span className="text-2xl mr-4">🍜</span>
                            <div>
                                <strong className="text-white block">Ramen</strong>
                                <p className="text-gray-400">Try Ichiran for solo dining, or Afuri for yuzu-scented broth.</p>
                            </div>
                        </li>
                        <li className="flex items-start">
                            <span className="text-2xl mr-4">🍣</span>
                            <div>
                                <strong className="text-white block">Conveyor Belt Sushi (Kaitenzushi)</strong>
                                <p className="text-gray-400">Sushiro and Kura Sushi are cheap, fun, and delicious.</p>
                            </div>
                        </li>
                        <li className="flex items-start">
                            <span className="text-2xl mr-4">🍢</span>
                            <div>
                                <strong className="text-white block">Izakaya</strong>
                                <p className="text-gray-400">Japanese gastropubs. Order yakitori, beer, and share plates.</p>
                            </div>
                        </li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="hidden">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-purple-500 mr-4">04.</span> Hidden Gems
                    </h2>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Yanaka Ginza:** A preserved 1950s shopping street with a cat theme.</li>
                        <li>**Todoroki Valley:** A jungle ravine in the middle of the city.</li>
                        <li>**Golden Gai:** Tiny bars in Shinjuku that seat only 4-5 people.</li>
                    </ul>
                </section>

                {/* Chapter 5 */}
                <section id="daytrips">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-purple-500 mr-4">05.</span> Day Trips
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Kamakura</h3>
                            <p className="text-gray-400">The "Kyoto of the East". Giant Buddha, temples, and beaches. 1 hour from Tokyo.</p>
                        </div>
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Nikko</h3>
                            <p className="text-gray-400">Stunning shrines in the mountains. Beautiful in autumn. 2 hours from Tokyo.</p>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-purple-900/50 to-slate-900 rounded-2xl p-8 text-center border border-purple-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Explore Tokyo!</h3>
                    <p className="text-gray-400 mb-6">
                        Get lost in the side streets. That's where the magic happens.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
