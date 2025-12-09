import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Japanese Etiquette: Do's and Don'ts | Anime Actua",
    description: "Avoid cultural faux pas. Learn about bowing, chopstick manners, and train etiquette to travel with respect.",
};

export default function EtiquetteGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-pink-500">Japanese Etiquette</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Culture Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Japanese Etiquette: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-600">
                        Do's and Don'ts
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Japan is famous for its politeness. While foreigners are forgiven for small mistakes, knowing the basics shows respect and opens doors.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Essential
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
                        { id: 'bowing', title: '1. Bowing Basics' },
                        { id: 'chopsticks', title: '2. Chopstick Manners' },
                        { id: 'trains', title: '3. Train Etiquette' },
                        { id: 'shrines', title: '4. Shrines & Temples' },
                        { id: 'onsen', title: '5. Onsen Rules' },
                        { id: 'tipping', title: '6. Tipping' },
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
                <section id="bowing">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">01.</span> Bowing Basics
                    </h2>
                    <p className="text-gray-300">
                        Bowing (Ojigi) is used for greetings, apologies, and gratitude.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2">
                        <li>**The Nod (Eshaku):** 15 degrees. Casual greeting.</li>
                        <li>**The Respectful Bow (Keirei):** 30 degrees. Business meetings, thanking someone.</li>
                        <li>**The Deep Bow (Saikeirei):** 45 degrees. Deep apologies or high respect.</li>
                    </ul>
                </section>

                {/* Chapter 2 */}
                <section id="chopsticks">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">02.</span> Chopstick Manners
                    </h2>
                    <div className="bg-red-900/30 p-6 rounded-xl border border-red-900/50">
                        <h3 className="text-xl font-bold text-red-400 mb-2">NEVER Do These:</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li>❌ **Sticking chopsticks vertically in rice:** This resembles a funeral ritual.</li>
                            <li>❌ **Passing food chopstick-to-chopstick:** Also a funeral ritual (handling bones).</li>
                            <li>❌ **Rubbing chopsticks together:** Implies they are cheap/splintery.</li>
                        </ul>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="trains">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">03.</span> Train Etiquette
                    </h2>
                    <p className="text-gray-300">
                        Trains are quiet zones.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2">
                        <li>Set phone to silent mode (Manner Mode).</li>
                        <li>Do not talk on the phone.</li>
                        <li>Do not eat or drink (except on Shinkansen/Green Cars).</li>
                        <li>Give up priority seats to elderly, pregnant women, or disabled passengers.</li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="shrines">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">04.</span> Shrines & Temples
                    </h2>
                    <p className="text-gray-300 mb-4">
                        **Shrines (Shinto):** Bow at the Torii gate. Wash hands. Bow twice, clap twice, pray, bow once.
                    </p>
                    <p className="text-gray-300">
                        **Temples (Buddhist):** Bow at the gate. Wash hands. Burn incense (waft smoke towards you). Pray silently (do NOT clap).
                    </p>
                </section>

                {/* Chapter 5 */}
                <section id="onsen">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">05.</span> Onsen Rules
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <ul className="space-y-2 text-gray-300">
                            <li>1. **Wash thoroughly** before entering the bath.</li>
                            <li>2. **No swimsuits.** You must be naked.</li>
                            <li>3. **Keep your towel out of the water.** Put it on your head.</li>
                            <li>4. **No tattoos** (usually). Check ahead if you have ink.</li>
                        </ul>
                    </div>
                </section>

                {/* Chapter 6 */}
                <section id="tipping">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">06.</span> Tipping
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
                        <h3 className="text-2xl font-bold text-white mb-2">NO TIPPING!</h3>
                        <p className="text-gray-400">
                            Tipping is not practiced in Japan. It can even be considered rude or confusing. Good service is standard.
                        </p>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-pink-900/50 to-slate-900 rounded-2xl p-8 text-center border border-pink-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Travel with Respect</h3>
                    <p className="text-gray-400 mb-6">
                        When in Rome... do as the Romans do.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
