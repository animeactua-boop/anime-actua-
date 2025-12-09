import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Learning Japanese: A Beginner's Roadmap | Anime Actua",
    description: "From Hiragana to N1. Best textbooks, apps, and immersion strategies to master the language efficiently.",
};

export default function LearningJapaneseGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-green-500">Learning Japanese</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Language Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Learning Japanese: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                        A Beginner's Roadmap
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Japanese is considered one of the hardest languages for English speakers, but with the right roadmap, it's entirely conquerable. Here is your step-by-step guide from zero to hero.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: November 2025
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'writing', title: '1. The Writing Systems' },
                        { id: 'grammar', title: '2. Grammar Basics' },
                        { id: 'textbooks', title: '3. Best Textbooks' },
                        { id: 'apps', title: '4. Apps & Tools' },
                        { id: 'immersion', title: '5. Immersion Strategy' },
                        { id: 'jlpt', title: '6. JLPT Levels' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-green-400 hover:text-green-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-green-600 group-hover:text-white transition-colors">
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
                <section id="writing">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">01.</span> The Writing Systems
                    </h2>
                    <p className="text-gray-300">
                        Japanese uses three scripts simultaneously. You must learn them in this order:
                    </p>
                    <div className="grid md:grid-cols-3 gap-4 my-8">
                        <div className="bg-slate-800 p-6 rounded-xl text-center border border-slate-700">
                            <div className="text-3xl font-bold text-white mb-1">Hiragana</div>
                            <div className="text-sm text-gray-400">Phonetic Alphabet</div>
                            <p className="text-xs text-gray-500 mt-2">Used for grammar & native words.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl text-center border border-slate-700">
                            <div className="text-3xl font-bold text-white mb-1">Katakana</div>
                            <div className="text-sm text-gray-400">Phonetic Alphabet</div>
                            <p className="text-xs text-gray-500 mt-2">Used for foreign loan words.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl text-center border border-slate-700">
                            <div className="text-3xl font-bold text-white mb-1">Kanji</div>
                            <div className="text-sm text-gray-400">Chinese Characters</div>
                            <p className="text-xs text-gray-500 mt-2">Used for meaning (nouns, stems).</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="grammar">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">02.</span> Grammar Basics
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Japanese grammar is SOV (Subject-Object-Verb). This is different from English (SVO).
                    </p>
                    <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-green-500 my-6">
                        <h4 className="text-white font-bold mb-2">Example: "I eat sushi"</h4>
                        <p className="text-gray-300">
                            English: I (Subject) eat (Verb) sushi (Object).<br />
                            Japanese: Watashi wa (I) sushi o (sushi) tabemasu (eat).
                        </p>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="textbooks">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">03.</span> Best Textbooks
                    </h2>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Genki I & II</strong>
                            <p className="text-gray-400">The gold standard for university students. Great explanations.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Minna no Nihongo</strong>
                            <p className="text-gray-400">Full immersion style (all Japanese). Harder but effective.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="apps">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">04.</span> Apps & Tools
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Anki</h3>
                            <p className="text-gray-400">Spaced Repetition System (SRS) flashcards. Essential for vocabulary.</p>
                        </div>
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Wanikani</h3>
                            <p className="text-gray-400">The best tool for learning Kanji. Gamified and effective.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 5 */}
                <section id="immersion">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">05.</span> Immersion Strategy
                    </h2>
                    <p className="text-gray-300">
                        Don't just study textbooks. Consume media!
                    </p>
                    <ul className="list-disc list-inside text-gray-300 mt-4 space-y-2">
                        <li>Watch anime without subtitles (or with JP subs).</li>
                        <li>Listen to Japanese podcasts (e.g., Nihongo con Teppei).</li>
                        <li>Change your phone language to Japanese.</li>
                    </ul>
                </section>

                {/* Chapter 6 */}
                <section id="jlpt">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">06.</span> JLPT Levels
                    </h2>
                    <p className="text-gray-300 mb-6">
                        The Japanese Language Proficiency Test (JLPT) has 5 levels.
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-600">
                                    <th className="py-3 text-white">Level</th>
                                    <th className="py-3 text-white">Description</th>
                                    <th className="py-3 text-white">Study Time</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-green-400">N5</td>
                                    <td className="py-3">Basic understanding.</td>
                                    <td className="py-3">~350 hours</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-green-400">N4</td>
                                    <td className="py-3">Basic daily conversation.</td>
                                    <td className="py-3">~600 hours</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-yellow-400">N3</td>
                                    <td className="py-3">Everyday situations.</td>
                                    <td className="py-3">~1100 hours</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-red-400">N2</td>
                                    <td className="py-3">Business level.</td>
                                    <td className="py-3">~1800 hours</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-red-600">N1</td>
                                    <td className="py-3">Near-native fluency.</td>
                                    <td className="py-3">~3000+ hours</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-green-900/50 to-slate-900 rounded-2xl p-8 text-center border border-green-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Start Learning Today!</h3>
                    <p className="text-gray-400 mb-6">
                        Consistency is key. 15 minutes a day is better than 2 hours once a week.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
