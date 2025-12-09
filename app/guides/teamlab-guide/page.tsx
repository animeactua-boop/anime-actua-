import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "TeamLab Planets vs Borderless: Which One to Visit? | Anime Actua",
    description: "The ultimate guide to Tokyo's digital art museums. TeamLab Planets (Toyosu) vs the new TeamLab Borderless (Azabudai Hills).",
    keywords: ["TeamLab Planets", "TeamLab Borderless", "Tokyo Digital Art Museum", "TeamLab Tickets", "Tokyo Instagram Spots"],
};

export default function TeamLabGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-violet-500">TeamLab Guide</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Art & Culture
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    TeamLab Guide: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-600">
                        Planets vs Borderless
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Tokyo has two major TeamLab museums. They look similar on Instagram, but the experience is completely different. Which one is for you?
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Photo Spots
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        8 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'planets', title: '1. TeamLab Planets (Toyosu)' },
                        { id: 'borderless', title: '2. TeamLab Borderless (Azabudai)' },
                        { id: 'clothing', title: '3. Clothing Advice (Important)' },
                        { id: 'verdict', title: '4. The Verdict' },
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
                <section id="planets">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">01.</span> TeamLab Planets (Toyosu)
                    </h2>
                    <p className="text-gray-300 mb-4">
                        **Concept:** "Body Immersive". You walk barefoot through water, beanbags, and crystal lights.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Key Feature:** Water area. You will get wet up to your knees.</li>
                        <li>**Structure:** One-way path. You follow a set route.</li>
                        <li>**Vibe:** Sensory, tactile, fun.</li>
                        <li>**Duration:** 1-2 hours.</li>
                    </ul>
                </section>

                {/* Chapter 2 */}
                <section id="borderless">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">02.</span> TeamLab Borderless (Azabudai Hills)
                    </h2>
                    <p className="text-gray-300 mb-4">
                        **Concept:** "Mapless Museum". Art moves between rooms. There is no map and no set path.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Key Feature:** The "Bubble Universe" and "Crystal World".</li>
                        <li>**Structure:** Maze-like. You explore freely and get lost.</li>
                        <li>**Vibe:** Artistic, wandering, infinite.</li>
                        <li>**Duration:** 3+ hours.</li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="clothing">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">03.</span> Clothing Advice (Important)
                    </h2>
                    <div className="bg-violet-900/20 p-6 rounded-xl border border-violet-900/50">
                        <strong className="text-violet-400 block mb-2">Mirrored Floors!</strong>
                        <p className="text-gray-300 mb-4">
                            Both museums have rooms with mirrored floors. If you wear a skirt or dress, people below can see up.
                        </p>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>**Wear shorts or pants.** (They offer rental shorts, but they are ugly).</li>
                            <li>**Planets:** You will be barefoot. Wear pants that can roll up above your knees for the water area.</li>
                            <li>**Borderless:** Wear comfortable shoes. You will walk a lot.</li>
                        </ul>
                    </div>
                </section>

                {/* Chapter 4 */}
                <section id="verdict">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-violet-500 mr-4">04.</span> The Verdict
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Choose Planets If...</h3>
                            <ul className="list-disc list-inside text-gray-400">
                                <li>You have limited time (1-2 hours).</li>
                                <li>You want a unique sensory experience (water).</li>
                                <li>You are with kids (they love the water).</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Choose Borderless If...</h3>
                            <ul className="list-disc list-inside text-gray-400">
                                <li>You want to get lost in art.</li>
                                <li>You have 3+ hours to explore.</li>
                                <li>You prefer not to get wet.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-violet-900/50 to-slate-900 rounded-2xl p-8 text-center border border-violet-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Why not both?</h3>
                    <p className="text-gray-400 mb-6">
                        If you have the time and budget, they are different enough to justify visiting both.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
