import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Super Nintendo World & USJ Guide: How to Get Entry | Anime Actua",
    description: "The ultimate guide to Universal Studios Japan. How to get Timed Entry Tickets for Nintendo World, Express Pass tips, and best rides.",
    keywords: ["Super Nintendo World", "USJ Guide", "Universal Studios Japan", "Mario Kart Ride", "USJ Express Pass", "Harry Potter World Osaka"],
};

export default function NintendoGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-red-500">Nintendo World</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Theme Park Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Super Nintendo World: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                        The Ultimate USJ Guide
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Universal Studios Japan (USJ) in Osaka is home to the world's first Super Nintendo World. But you can't just walk in. Here is how to guarantee entry.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Entry Rules
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        12 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'entry', title: '1. How to Get Entry (CRITICAL)' },
                        { id: 'express', title: '2. Is Express Pass Worth It?' },
                        { id: 'rides', title: '3. Best Rides' },
                        { id: 'food', title: '4. Toad\'s Cafe' },
                        { id: 'bands', title: '5. Power-Up Bands' },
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
                <section id="entry">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">01.</span> How to Get Entry (CRITICAL)
                    </h2>
                    <div className="bg-red-900/30 p-6 rounded-xl border border-red-900/50 mb-6">
                        <strong className="text-red-400 block mb-2 text-xl">WARNING: Area is Timed Entry Only</strong>
                        <p className="text-gray-300">
                            You cannot just walk into Super Nintendo World. You need a "Timed Entry Ticket" (Area Timed Entry Ticket).
                        </p>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">3 Ways to Get In:</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**1. Express Pass (Guaranteed):** Buy an Express Pass that includes Nintendo World. Expensive but guarantees entry time.</li>
                        <li>**2. App Lottery (Free):** Once inside the park, scan your ticket in the USJ App and apply for a slot. Slots run out by 10 AM.</li>
                        <li>**3. Super Early (Risky):** Arrive at the gates 2 hours before opening and run straight there.</li>
                    </ul>
                </section>

                {/* Chapter 2 */}
                <section id="express">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">02.</span> Is Express Pass Worth It?
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl">
                        <p className="text-gray-300 mb-4">
                            **YES.** If you are flying all the way to Japan, spend the extra money.
                        </p>
                        <p className="text-gray-300">
                            Wait times for "Mario Kart: Koopa's Challenge" can reach **180 minutes**. With Express Pass, it's 10 minutes. It also guarantees your entry into the Nintendo area.
                        </p>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="rides">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">03.</span> Best Rides
                    </h2>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Mario Kart: Koopa's Challenge</strong>
                            <p className="text-gray-400">AR racing game. Throw shells at other karts. Absolute must-do.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Yoshi's Adventure</strong>
                            <p className="text-gray-400">Slow, scenic ride. Great for kids and photos of the park.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Harry Potter and the Forbidden Journey</strong>
                            <p className="text-gray-400">In the Wizarding World area. Still one of the best dark rides in the world.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="food">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">04.</span> Toad's Cafe
                    </h2>
                    <p className="text-gray-300 mb-4">
                        The food is adorable. Try the **Super Mushroom Pizza Bowl** or the **? Block Tiramisu**.
                    </p>
                    <div className="bg-yellow-900/30 p-4 rounded-lg border border-yellow-900/50">
                        <strong className="text-yellow-400 block mb-1">Pro Tip:</strong>
                        <p className="text-sm text-gray-300">
                            Toad's Cafe also requires a timed ticket sometimes. Go there immediately after entering the Nintendo area to get a ticket.
                        </p>
                    </div>
                </section>

                {/* Chapter 5 */}
                <section id="bands">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">05.</span> Power-Up Bands
                    </h2>
                    <p className="text-gray-300">
                        You can buy a wristband (¥4,200) that syncs with the app. It lets you punch blocks, collect coins, and play mini-games around the park.
                    </p>
                    <p className="text-gray-300 mt-2">
                        **Verdict:** Worth it if you want the full interactive experience, otherwise skip it. It works as an Amiibo on your Switch at home!
                    </p>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-red-900/50 to-slate-900 rounded-2xl p-8 text-center border border-red-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Let's-a Go!</h3>
                    <p className="text-gray-400 mb-6">
                        Buy your tickets 2 months in advance. Seriously.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
