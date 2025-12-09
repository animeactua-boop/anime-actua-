import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Must-Eat Japan: Top 10 Foods & Restaurant Guide | Anime Actua",
    description: "The ultimate Japanese food guide. From Sushi and Ramen to Wagyu and Okonomiyaki. Learn table manners and how to order.",
    keywords: ["Japanese Food", "Must Eat Japan", "Sushi Guide", "Ramen Japan", "Wagyu Beef", "Japanese Table Manners"],
};

export default function FoodGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-red-500">Food Guide</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Culinary Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Must-Eat Japan: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-600">
                        Sushi, Ramen & Wagyu
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Japan is a food lover's paradise. But with so many options, where do you start? Here is your checklist of 10 dishes you simply cannot miss.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Top 10 List
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        15 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'top10', title: '1. Top 10 Must-Eats' },
                        { id: 'etiquette', title: '2. Table Manners' },
                        { id: 'types', title: '3. Restaurant Types' },
                        { id: 'ordering', title: '4. How to Order' },
                        { id: 'vegetarian', title: '5. Vegetarian Tips' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-red-400 hover:text-red-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-red-600 group-hover:text-white transition-colors">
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
                <section id="top10">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">01.</span> Top 10 Must-Eats
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">1. Sushi</h3>
                            <p className="text-gray-400">From conveyor belt (Kaiten) to high-end Omakase. Try fatty tuna (Otoro).</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">2. Ramen</h3>
                            <p className="text-gray-400">Tonkotsu (pork bone) in Fukuoka, Miso in Sapporo, Shoyu in Tokyo.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">3. Wagyu Beef</h3>
                            <p className="text-gray-400">Kobe beef is famous, but Matsusaka and Omi beef are just as good.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">4. Okonomiyaki</h3>
                            <p className="text-gray-400">Savory pancake. Hiroshima style (layered) vs Osaka style (mixed).</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="etiquette">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">02.</span> Table Manners
                    </h2>
                    <div className="bg-red-900/20 p-6 rounded-xl border border-red-900/50 mb-6">
                        <strong className="text-red-400 block mb-1">Itadakimasu!</strong>
                        <p className="text-gray-300">Say this before you eat. It means "I humbly receive".</p>
                    </div>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Slurping is Good:** When eating noodles, slurping shows you enjoy it and cools the noodles.</li>
                        <li>**No Tipping:** Service is included. Leaving money is confusing.</li>
                        <li>**Oshibori:** Use the wet towel to wipe your hands, not your face.</li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="types">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">03.</span> Restaurant Types
                    </h2>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Izakaya</strong>
                            <p className="text-gray-400">Japanese pub. Small plates (Yakitori, Edamame) and lots of beer/sake.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Yakiniku</strong>
                            <p className="text-gray-400">Grilled meat. You cook raw meat at your table.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Depachika</strong>
                            <p className="text-gray-400">Department store basements. High-end food halls with amazing bento.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="ordering">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">04.</span> How to Order
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Many restaurants have ticket machines (Shokken) at the entrance.
                    </p>
                    <ol className="list-decimal list-inside text-gray-300 space-y-2">
                        <li>Put money in the machine.</li>
                        <li>Press the button for the food you want.</li>
                        <li>Take the ticket and give it to the staff.</li>
                        <li>Sit down and wait for your food.</li>
                    </ol>
                </section>

                {/* Chapter 5 */}
                <section id="vegetarian">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">05.</span> Vegetarian Tips
                    </h2>
                    <p className="text-gray-300">
                        Japan can be hard for vegetarians as Dashi (fish stock) is in everything.
                    </p>
                    <div className="bg-slate-800 p-6 rounded-xl mt-4">
                        <h3 className="text-xl font-bold text-white mb-2">Use "HappyCow"</h3>
                        <p className="text-gray-400">
                            This app is a lifesaver. Also look for "Shojin Ryori" (Buddhist monk cuisine) which is strictly vegan.
                        </p>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-red-900/50 to-slate-900 rounded-2xl p-8 text-center border border-red-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Ready to Eat?</h3>
                    <p className="text-gray-400 mb-6">
                        Don't be afraid to try new things. The convenience store egg sandwich is legendary for a reason.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
