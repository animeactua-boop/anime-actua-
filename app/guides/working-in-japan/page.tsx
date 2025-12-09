import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Working in Japan: Career Guide | Anime Actua",
    description: "Job hunting tips, work culture insights, and how to find English-speaking jobs in tech and teaching.",
};

export default function WorkingInJapanGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-emerald-500">Working in Japan</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Career Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Working in Japan: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600">
                        Career Guide
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Finding a job in Japan is a dream for many. Whether you want to teach English or work in tech, here is how to navigate the Japanese job market.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: New
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'market', title: '1. Job Market Overview' },
                        { id: 'teaching', title: '2. Teaching English' },
                        { id: 'tech', title: '3. Tech Jobs' },
                        { id: 'resume', title: '4. Resume (Rirekisho)' },
                        { id: 'culture', title: '5. Work Culture' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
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
                <section id="market">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-emerald-500 mr-4">01.</span> Job Market Overview
                    </h2>
                    <p className="text-gray-300">
                        Japan has a labor shortage, which is good news for foreigners. However, language ability is the main barrier.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 my-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">N1/N2 Level</h3>
                            <p className="text-gray-400">Opens up 90% of jobs. You can work in sales, marketing, general office roles.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">No Japanese</h3>
                            <p className="text-gray-400">Limited to English teaching, IT/Engineering (in international companies), and recruitment.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="teaching">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-emerald-500 mr-4">02.</span> Teaching English
                    </h2>
                    <p className="text-gray-300 mb-4">
                        The most common entry point.
                    </p>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">JET Programme</strong>
                            <p className="text-gray-400">Government sponsored. Best pay and benefits. Competitive.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Eikaiwa (Conversation Schools)</strong>
                            <p className="text-gray-400">Private companies (Nova, Aeon). Easier to get hired, but hours can be irregular.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">ALT (Assistant Language Teacher)</strong>
                            <p className="text-gray-400">Work in public schools assisting a Japanese teacher.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="tech">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-emerald-500 mr-4">03.</span> Tech Jobs
                    </h2>
                    <p className="text-gray-300">
                        Software engineering is high demand. Many modern tech companies in Tokyo (Rakuten, Mercari, Line) hire foreigners and speak English internally.
                    </p>
                    <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-emerald-500 my-6">
                        <h4 className="text-white font-bold mb-2">Sites to find Tech Jobs</h4>
                        <ul className="list-disc list-inside text-gray-400">
                            <li>Japan Dev</li>
                            <li>TokyoDev</li>
                            <li>Wantedly</li>
                            <li>LinkedIn</li>
                        </ul>
                    </div>
                </section>

                {/* Chapter 4 */}
                <section id="resume">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-emerald-500 mr-4">04.</span> Resume (Rirekisho)
                    </h2>
                    <p className="text-gray-300">
                        Traditional Japanese companies require a specific handwritten format called *Rirekisho*. It includes a photo and strict formatting.
                    </p>
                    <p className="text-gray-300 mt-4">
                        Modern/International companies usually accept a standard English CV. **Know your audience.**
                    </p>
                </section>

                {/* Chapter 5 */}
                <section id="culture">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-emerald-500 mr-4">05.</span> Work Culture
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Nomikai</h3>
                            <p className="text-gray-400">Drinking parties with coworkers. Often considered "work" for bonding.</p>
                        </div>
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Overtime (Zangyou)</h3>
                            <p className="text-gray-400">Can be common, but labor laws are improving. Check the company's reputation.</p>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-emerald-900/50 to-slate-900 rounded-2xl p-8 text-center border border-emerald-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Build Your Career</h3>
                    <p className="text-gray-400 mb-6">
                        Japan needs global talent. That means you.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
