import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Onsen & Ryokan Guide: Etiquette & Tattoos | Anime Actua",
    description: "How to take a Japanese bath (Onsen) without embarrassment. A guide to Ryokan hospitality, Yukata, and tattoo-friendly hot springs.",
    keywords: ["Onsen Etiquette", "Ryokan Japan", "Tattoo Friendly Onsen", "Hakone Onsen", "Kinosaki Onsen", "Japanese Bath Culture"],
};

export default function OnsenGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-cyan-500">Onsen Guide</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-cyan-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Culture Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Onsen & Ryokan: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-600">
                        The Ultimate Relaxation
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Stripping naked with strangers is daunting, but it's the quintessence of Japanese culture. Here is how to do it right.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Tattoo Friendly
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'etiquette', title: '1. Onsen Etiquette (Must Read)' },
                        { id: 'tattoos', title: '2. What if I have Tattoos?' },
                        { id: 'ryokan', title: '3. The Ryokan Experience' },
                        { id: 'locations', title: '4. Best Onsen Towns' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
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
                <section id="etiquette">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-cyan-500 mr-4">01.</span> Onsen Etiquette (Must Read)
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <ol className="list-decimal list-inside text-gray-300 space-y-3">
                            <li>**Undress completely:** No swimsuits allowed (unless specified as a "mixed" or "swimsuit" zone).</li>
                            <li>**Wash first:** Sit on the small stool and scrub yourself clean BEFORE entering the bath.</li>
                            <li>**Don't dunk your towel:** Keep your small towel on your head or the side of the bath. Never in the water.</li>
                            <li>**Keep hair up:** Long hair should be tied up and not touch the water.</li>
                            <li>**No splashing:** It's a place for quiet relaxation.</li>
                        </ol>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="tattoos">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-cyan-500 mr-4">02.</span> What if I have Tattoos?
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Traditionally, tattoos are associated with the Yakuza, so many onsens ban them. But things are changing.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Cover it up:** If it's small, use a skin-colored bandage (available at drugstores).</li>
                        <li>**Private Onsen (Kashikiri):** Rent a private bath for 1 hour. No one will see you.</li>
                        <li>**Rooms with Onsen:** Book a Ryokan room with its own open-air bath (Rotenburo). Expensive but luxurious.</li>
                        <li>**Tattoo-Friendly Spots:** Kinosaki Onsen is famous for welcoming everyone, tattoos included.</li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="ryokan">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-cyan-500 mr-4">03.</span> The Ryokan Experience
                    </h2>
                    <p className="text-gray-300 mb-4">
                        A Ryokan is a traditional Japanese inn. It's not just a hotel; it's an experience.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Tatami & Futon</h3>
                            <p className="text-gray-400">You sleep on the floor on a futon mattress. It's surprisingly comfortable.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Kaiseki Dinner</h3>
                            <p className="text-gray-400">An elaborate multi-course dinner served in your room or a private dining hall.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Yukata</h3>
                            <p className="text-gray-400">A light cotton kimono. You wear this everywhere inside the Ryokan, even to dinner.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 4 */}
                <section id="locations">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-cyan-500 mr-4">04.</span> Best Onsen Towns
                    </h2>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Hakone</strong>
                            <p className="text-gray-400">Close to Tokyo. Views of Mt. Fuji. Very tourist-friendly.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Kinosaki Onsen</strong>
                            <p className="text-gray-400">Near Kyoto. Walk around town in your Yukata visiting 7 public baths.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Beppu</strong>
                            <p className="text-gray-400">In Kyushu. The "Onsen Capital" with steaming hells (Jigoku) you can view.</p>
                        </li>
                    </ul>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-cyan-900/50 to-slate-900 rounded-2xl p-8 text-center border border-cyan-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Soak it up</h3>
                    <p className="text-gray-400 mb-6">
                        There is nothing better than a hot bath after walking 20,000 steps in Tokyo.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
