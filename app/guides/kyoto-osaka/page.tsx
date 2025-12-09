import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Kyoto vs Osaka: 3 Day Itinerary & Travel Guide | Anime Actua",
    description: "The ultimate Golden Route guide. Fushimi Inari, Dotonbori, and Arashiyama. How to split your time between Kyoto and Osaka.",
    keywords: ["Kyoto Itinerary", "Osaka Food Guide", "Kyoto vs Osaka", "Fushimi Inari", "Dotonbori", "Kiyomizudera", "Japan Golden Route"],
};

export default function KyotoOsakaGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-orange-500">Kyoto & Osaka</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Travel Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Kyoto vs Osaka: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
                        The Golden Route
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    They are only 15 minutes apart by Shinkansen, but worlds apart in culture. The traditional heart of Japan vs the neon kitchen of the nation.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: 3 Day Itinerary
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'kyoto', title: '1. Kyoto Highlights' },
                        { id: 'osaka', title: '2. Osaka Highlights' },
                        { id: 'itinerary', title: '3. 3-Day Itinerary' },
                        { id: 'food', title: '4. What to Eat' },
                        { id: 'transport', title: '5. Getting Around' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-orange-400 hover:text-orange-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-orange-600 group-hover:text-white transition-colors">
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
                <section id="kyoto">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-orange-500 mr-4">01.</span> Kyoto Highlights
                    </h2>
                    <p className="text-gray-300 mb-4">
                        The former capital for over 1000 years. It's where you go for temples, shrines, and Geisha culture.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Fushimi Inari</h3>
                            <p className="text-gray-400">The thousands of orange Torii gates. Hike to the top for a view of the city.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Kiyomizudera</h3>
                            <p className="text-gray-400">The wooden stage temple. Stunning views, especially in autumn.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Arashiyama</h3>
                            <p className="text-gray-400">The bamboo grove. Visit early (7 AM) to avoid the crowds.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Kinkakuji</h3>
                            <p className="text-gray-400">The Golden Pavilion. It's literally covered in gold leaf.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="osaka">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-orange-500 mr-4">02.</span> Osaka Highlights
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Loud, friendly, and obsessed with food. Osaka is the rebellious younger brother to Kyoto's strict older sister.
                    </p>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Dotonbori</strong>
                            <p className="text-gray-400">The neon heart of Osaka. The Glico Man sign and giant crab restaurants.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Osaka Castle</strong>
                            <p className="text-gray-400">A modern reconstruction, but the park and walls are impressive.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Shinsekai</strong>
                            <p className="text-gray-400">Retro-futuristic district. Great for Kushikatsu (fried skewers).</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="itinerary">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-orange-500 mr-4">03.</span> 3-Day Itinerary
                    </h2>
                    <div className="space-y-6">
                        <div className="border-l-4 border-orange-500 pl-6">
                            <h3 className="text-xl font-bold text-white">Day 1: Classic Kyoto</h3>
                            <p className="text-gray-400">Morning: Fushimi Inari. Afternoon: Kiyomizudera and Gion district. Evening: Pontocho Alley.</p>
                        </div>
                        <div className="border-l-4 border-orange-500 pl-6">
                            <h3 className="text-xl font-bold text-white">Day 2: Nature & Gold</h3>
                            <p className="text-gray-400">Morning: Arashiyama Bamboo Grove. Afternoon: Kinkakuji (Golden Pavilion). Evening: Travel to Osaka.</p>
                        </div>
                        <div className="border-l-4 border-orange-500 pl-6">
                            <h3 className="text-xl font-bold text-white">Day 3: Osaka Vibes</h3>
                            <p className="text-gray-400">Morning: Osaka Castle. Afternoon: Shopping in Shinsaibashi. Evening: Food tour in Dotonbori.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 4 */}
                <section id="food">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-orange-500 mr-4">04.</span> What to Eat
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Osaka is known as "Kuidaore" (Eat until you drop).
                    </p>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>**Takoyaki:** Octopus balls. Eat them piping hot.</li>
                            <li>**Okonomiyaki:** Savory pancakes. Osaka style is mixed together.</li>
                            <li>**Kushikatsu:** Deep-fried skewers of meat and veg. No double dipping!</li>
                            <li>**Kaiseki (Kyoto):** Traditional multi-course meal. Expensive but worth it.</li>
                            <li>**Matcha (Kyoto):** Green tea ice cream, parfaits, and tea ceremonies.</li>
                        </ul>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-orange-900/50 to-slate-900 rounded-2xl p-8 text-center border border-orange-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Which one is better?</h3>
                    <p className="text-gray-400 mb-6">
                        You don't have to choose. Visit both. They complete the Japanese experience.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
