import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Anime Pilgrimage Guide: Real Life Locations (Seichi Junrei) | Anime Actua",
    description: "Visit the real life locations from Your Name, Evangelion, Bocchi the Rock, and more. The ultimate Seichi Junrei guide for anime fans.",
    keywords: ["Anime Pilgrimage", "Seichi Junrei", "Anime Locations", "Your Name Stairs", "Akihabara Guide", "Ghibli Museum"],
};

export default function AnimePilgrimageGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-violet-500">Anime Pilgrimage</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Otaku Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Anime Pilgrimage: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-600">
                        Real Life Locations
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    "Seichi Junrei" (Holy Pilgrimage) is the act of visiting real-world locations featured in anime. From the stairs of *Your Name* to the shrines of *Love Live*, here are the must-visit spots.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Map Included
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        18 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'tokyo', title: '1. Tokyo Locations' },
                        { id: 'ghibli', title: '2. Ghibli Museum' },
                        { id: 'bocchi', title: '3. Bocchi the Rock (Shimokitazawa)' },
                        { id: 'yourname', title: '4. Your Name (Suga Shrine)' },
                        { id: 'akiba', title: '5. Akihabara Guide' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-violet-400 hover:text-violet-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-violet-600 group-hover:text-white transition-colors">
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
                <section id="tokyo">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">01.</span> Tokyo Locations
                    </h2>
                    <p className="text-gray-300">
                        Tokyo is the setting for countless anime. You can't walk 5 minutes without seeing something familiar.
                    </p>
                    <ul className="space-y-4 mt-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Shinjuku Station</strong>
                            <p className="text-gray-400">Featured in *Your Name*, *Weathering with You*, and *City Hunter*.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Tokyo Tower</strong>
                            <p className="text-gray-400">Iconic in *Cardcaptor Sakura*, *Sailor Moon*, and *One Piece*.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Odaiba</strong>
                            <p className="text-gray-400">Home of the giant Gundam statue and setting for *Digimon Adventure*.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 2 */}
                <section id="ghibli">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">02.</span> Ghibli Museum
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <p className="text-gray-300 mb-4">
                            Located in Mitaka, Tokyo. It's a whimsical museum designed by Hayao Miyazaki himself.
                        </p>
                        <div className="bg-red-900/30 p-4 rounded-lg border border-red-900/50">
                            <strong className="text-red-400 block mb-1">WARNING: Tickets are hard to get.</strong>
                            <p className="text-sm text-gray-300">
                                Tickets go on sale on the 10th of every month for the FOLLOWING month. They sell out in minutes. Use a proxy service or be ready to click fast.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="bocchi">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">03.</span> Bocchi the Rock (Shimokitazawa)
                    </h2>
                    <p className="text-gray-300 mb-6">
                        The hit anime *Bocchi the Rock!* is set in Shimokitazawa, a trendy neighborhood known for live music and vintage clothes.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**SHELTER:** The real-life model for "STARRY", the live house where Kessoku Band plays.</li>
                        <li>**Village Vanguard:** The bookstore where Bocchi buys her guitar book.</li>
                        <li>**Shimokitazawa Station:** Featured in many transition scenes.</li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="yourname">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">04.</span> Your Name (Suga Shrine)
                    </h2>
                    <p className="text-gray-300 mb-6">
                        The iconic red stairs from the final scene of *Your Name* (Kimi no Na wa).
                    </p>
                    <div className="bg-slate-800 p-6 rounded-xl">
                        <h3 className="text-xl font-bold text-white mb-2">How to get there</h3>
                        <p className="text-gray-400">
                            Take the Marunouchi Line to **Yotsuya-sanchome Station**. Walk about 10 minutes to **Suga Shrine**. The stairs are right next to it.
                        </p>
                        <p className="text-sm text-gray-500 mt-2">Tip: Go early in the morning to avoid other fans taking photos.</p>
                    </div>
                </section>

                {/* Chapter 5 */}
                <section id="akiba">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">05.</span> Akihabara Guide
                    </h2>
                    <p className="text-gray-300 mb-6">
                        The Electric Town. The center of anime culture.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Shopping</h3>
                            <ul className="text-sm text-gray-400 space-y-1">
                                <li>• **Radio Kaikan:** 10 floors of figures and merch.</li>
                                <li>• **Animate:** Huge selection of new goods.</li>
                                <li>• **Mandarake:** Rare and vintage items.</li>
                            </ul>
                        </div>
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Experiences</h3>
                            <ul className="text-sm text-gray-400 space-y-1">
                                <li>• **Maid Cafes:** Try "At-Home Cafe" for a beginner-friendly experience.</li>
                                <li>• **Game Centers:** Play crane games at Gigo.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-violet-900/50 to-slate-900 rounded-2xl p-8 text-center border border-violet-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Start Your Pilgrimage</h3>
                    <p className="text-gray-400 mb-6">
                        Walking in the footsteps of your favorite characters is a surreal experience.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
