import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "JR Pass & Transport Guide: Is it Worth It in 2025? | Anime Actua",
    description: "The ultimate guide to the Japan Rail Pass (JR Pass). Calculator, price comparison, and tips for Shinkansen travel. Updated for 2025 price increases.",
    keywords: ["JR Pass", "Japan Rail Pass", "Shinkansen", "Suica", "Pasmo", "Japan Train Travel", "JR Pass Calculator"],
};

export default function JRPassGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-sky-500">JR Pass Guide</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Transport Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    JR Pass & Transport: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
                        The Ultimate Train Guide
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    The Japan Rail Pass (JR Pass) used to be a no-brainer. But with the massive price hike in late 2023, is it still worth it? We break down the math.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: 2025 Rules
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'worth-it', title: '1. Is the JR Pass Worth It?' },
                        { id: 'prices', title: '2. Current Prices (2025)' },
                        { id: 'alternatives', title: '3. Regional Passes & Alternatives' },
                        { id: 'ic-cards', title: '4. Suica vs. Pasmo' },
                        { id: 'shinkansen', title: '5. How to Ride the Shinkansen' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-sky-400 hover:text-sky-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-sky-600 group-hover:text-white transition-colors">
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
                <section id="worth-it">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-sky-500 mr-4">01.</span> Is the JR Pass Worth It?
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-red-500 mb-6">
                        <h3 className="text-xl font-bold text-white mb-2">Short Answer: Probably Not.</h3>
                        <p className="text-gray-300">
                            Unless you are doing a LOT of long-distance travel (e.g., Tokyo &rarr; Osaka &rarr; Hiroshima &rarr; Fukuoka &rarr; Tokyo) within 7 days, individual tickets are usually cheaper.
                        </p>
                    </div>
                    <p className="text-gray-300">
                        The "Golden Route" (Tokyo &rarr; Kyoto &rarr; Osaka &rarr; Tokyo) round trip costs about **¥29,000**. The 7-day JR Pass costs **¥50,000**. You would lose money buying the pass.
                    </p>
                </section>

                {/* Chapter 2 */}
                <section id="prices">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-sky-500 mr-4">02.</span> Current Prices (2025)
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-600">
                                    <th className="py-3 text-white">Duration</th>
                                    <th className="py-3 text-white">Ordinary Car</th>
                                    <th className="py-3 text-white">Green Car (First Class)</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-white">7 Days</td>
                                    <td className="py-3">¥50,000</td>
                                    <td className="py-3">¥70,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-white">14 Days</td>
                                    <td className="py-3">¥80,000</td>
                                    <td className="py-3">¥110,000</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-white">21 Days</td>
                                    <td className="py-3">¥100,000</td>
                                    <td className="py-3">¥140,000</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="alternatives">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-sky-500 mr-4">03.</span> Regional Passes & Alternatives
                    </h2>
                    <p className="text-gray-300 mb-6">
                        While the nationwide pass is expensive, **Regional Passes** are still great value.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">JR East Tohoku Area Pass</h3>
                            <p className="text-gray-400">Great for trips to Nikko, Sendai, and Aomori from Tokyo. 5 days for ¥30,000.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">JR Kansai Wide Area Pass</h3>
                            <p className="text-gray-400">Perfect for Osaka, Kyoto, Nara, Kobe, and Himeji. 5 days for ¥12,000.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 4 */}
                <section id="ic-cards">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-sky-500 mr-4">04.</span> Suica vs. Pasmo
                    </h2>
                    <p className="text-gray-300 mb-4">
                        These are rechargeable IC cards for local trains, subways, and buses. They are essentially identical.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Welcome Suica:** Red card. Valid for 28 days. No deposit. Get at Haneda/Narita.</li>
                        <li>**Pasmo Passport:** Hello Kitty design. Valid for 28 days. Get at Narita/Haneda.</li>
                        <li>**Mobile Suica:** Add to Apple Wallet (iPhone). Works with foreign credit cards (mostly Mastercard/Amex).</li>
                    </ul>
                </section>

                {/* Chapter 5 */}
                <section id="shinkansen">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-sky-500 mr-4">05.</span> How to Ride the Shinkansen
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <ol className="list-decimal list-inside text-gray-300 space-y-3">
                            <li>**Buy a Ticket:** Use the "SmartEX" app or green ticket machines at stations.</li>
                            <li>**Reserve a Seat:** Highly recommended, especially for luggage space (Bagge 160).</li>
                            <li>**Go through the gate:** Insert your ticket (and IC card if linked).</li>
                            <li>**Find your platform:** Look for the train name (e.g., Nozomi, Hikari).</li>
                            <li>**Enjoy the Bento:** Buying an "Ekiben" (station bento) is a tradition!</li>
                        </ol>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-sky-900/50 to-slate-900 rounded-2xl p-8 text-center border border-sky-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Plan Your Route</h3>
                    <p className="text-gray-400 mb-6">
                        Use Google Maps or Navitime for train schedules. They are 99.9% accurate.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
