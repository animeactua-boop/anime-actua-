import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Ghibli Park vs Ghibli Museum: How to Get Tickets (2025) | Anime Actua",
    description: "The complete guide to Studio Ghibli attractions. How to buy tickets for Ghibli Park (Nagoya) and the Ghibli Museum (Tokyo).",
    keywords: ["Ghibli Park Tickets", "Ghibli Museum Tickets", "Ghibli Grand Warehouse", "Totoro", "Studio Ghibli Japan", "Nagoya Travel"],
};

export default function GhibliGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-lime-500">Ghibli Guide</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-lime-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Anime Attraction
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Ghibli Park vs Museum: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-600">
                        How to Get Tickets
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Entering the world of Miyazaki is a dream for many, but getting tickets is a nightmare. Here is your strategy guide.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-lime-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Ticket Strategy
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-lime-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'museum', title: '1. Ghibli Museum (Tokyo)' },
                        { id: 'park', title: '2. Ghibli Park (Nagoya)' },
                        { id: 'tickets', title: '3. Buying Strategy' },
                        { id: 'comparison', title: '4. Which one is better?' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-lime-400 hover:text-lime-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-lime-600 group-hover:text-white transition-colors">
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
                <section id="museum">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-lime-500 mr-4">01.</span> Ghibli Museum (Tokyo)
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Located in Mitaka, Tokyo. It's a small, whimsical museum designed by Miyazaki himself.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Highlights:** The Catbus (kids only), the rooftop Robot Soldier from Laputa, and exclusive short films.</li>
                        <li>**Vibe:** Intimate, artistic, no photos allowed inside.</li>
                        <li>**Time:** 2-3 hours.</li>
                    </ul>
                </section>

                {/* Chapter 2 */}
                <section id="park">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-lime-500 mr-4">02.</span> Ghibli Park (Nagoya)
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Located in Aichi Expo Park, near Nagoya (1 hour from Tokyo by Shinkansen). It's a massive park with distinct areas.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Ghibli's Grand Warehouse</h3>
                            <p className="text-gray-400">The main indoor area. Exhibits, photo spots (No Face train scene), and shops.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Hill of Youth</h3>
                            <p className="text-gray-400">Features the antique shop from *Whisper of the Heart*.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Dondoko Forest</h3>
                            <p className="text-gray-400">Satsuki and Mei's house from *My Neighbor Totoro*.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Valley of Witches</h3>
                            <p className="text-gray-400">New area featuring *Kiki's Delivery Service* and *Howl's Moving Castle*.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="tickets">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-lime-500 mr-4">03.</span> Buying Strategy (CRITICAL)
                    </h2>
                    <div className="bg-red-900/30 p-6 rounded-xl border border-red-900/50 mb-6">
                        <strong className="text-red-400 block mb-2 text-xl">Tickets sell out instantly.</strong>
                        <p className="text-gray-300">
                            You must buy them online in advance. There are NO tickets at the door.
                        </p>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">When to buy:</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Ghibli Museum:** Tickets go on sale on the **10th of the previous month** at 10:00 AM JST. (e.g., Buy Oct tickets on Sep 10).</li>
                        <li>**Ghibli Park:** International tickets go on sale **2 months in advance** on the 10th at 2:00 PM JST.</li>
                    </ul>
                    <p className="text-gray-300 mt-4">
                        **Pro Tip:** Use a VPN if the site is blocking you, and have multiple devices ready. If you fail, check Lawson Ticket (Japanese site) if you can navigate Japanese.
                    </p>
                </section>

                {/* Chapter 4 */}
                <section id="comparison">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-lime-500 mr-4">04.</span> Which one is better?
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-600">
                                    <th className="py-3 text-white">Feature</th>
                                    <th className="py-3 text-white">Ghibli Museum</th>
                                    <th className="py-3 text-white">Ghibli Park</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-lime-400">Location</td>
                                    <td className="py-3">Tokyo (Easy)</td>
                                    <td className="py-3">Nagoya (Day Trip)</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-lime-400">Scale</td>
                                    <td className="py-3">Small / Intimate</td>
                                    <td className="py-3">Huge / Sprawling</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-lime-400">Rides</td>
                                    <td className="py-3">None</td>
                                    <td className="py-3">Carousel / Flying Machine</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-lime-400">Photos</td>
                                    <td className="py-3">Banned Inside</td>
                                    <td className="py-3">Encouraged</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-lime-900/50 to-slate-900 rounded-2xl p-8 text-center border border-lime-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Good Luck!</h3>
                    <p className="text-gray-400 mb-6">
                        May the odds be ever in your favor. It's worth the stress.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
