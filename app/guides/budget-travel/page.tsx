import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Budget Japan Travel Guide: How to Travel on $50/Day | Anime Actua",
    description: "Japan doesn't have to be expensive. Learn how to save money on accommodation, food, and transport. Capsule hotels, konbini hacks, and night buses.",
    keywords: ["Budget Japan Travel", "Cheap Japan", "Capsule Hotels", "Night Bus Japan", "Japan on a Budget", "Konbini Food"],
};

export default function BudgetTravelGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-green-500">Budget Travel</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Budget Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Budget Japan: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                        How to Travel on $50/Day
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Think Japan is expensive? Think again. With the weak Yen and some smart choices, it's cheaper than Europe or the US. Here is how to do it.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Money Saving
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
                        { id: 'accommodation', title: '1. Cheap Accommodation' },
                        { id: 'food', title: '2. Eating on a Budget' },
                        { id: 'transport', title: '3. Transport Hacks' },
                        { id: 'free', title: '4. Free Attractions' },
                        { id: 'shopping', title: '5. Tax-Free Shopping' },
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
                <section id="accommodation">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">01.</span> Cheap Accommodation
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Forget the Park Hyatt. Here is where you sleep to save money.
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-lg font-bold text-white mb-2">Capsule Hotels</h3>
                            <p className="text-green-400 font-bold">¥3,000 - ¥5,000</p>
                            <p className="text-sm text-gray-400 mt-2">Clean, futuristic, and cheap. Try "Nine Hours" chain.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-lg font-bold text-white mb-2">Manga Cafes</h3>
                            <p className="text-green-400 font-bold">¥1,500 - ¥2,500</p>
                            <p className="text-sm text-gray-400 mt-2">Sleep in a private booth with unlimited drinks and manga. Hardcore budget.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-lg font-bold text-white mb-2">Business Hotels</h3>
                            <p className="text-green-400 font-bold">¥6,000 - ¥9,000</p>
                            <p className="text-sm text-gray-400 mt-2">APA Hotel or Toyoko Inn. Small rooms, but private bath included.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="food">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">02.</span> Eating on a Budget
                    </h2>
                    <p className="text-gray-300 mb-4">
                        You can eat like a king for under ¥1,000 ($7).
                    </p>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Konbini (Convenience Stores)</strong>
                            <p className="text-gray-400">Onigiri (¥150), Bento boxes (¥500), Fried Chicken (¥200). 7-Eleven, Lawson, FamilyMart.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Beef Bowl Chains (Gyudon)</strong>
                            <p className="text-gray-400">Yoshinoya, Sukiya, Matsuya. A full meal for ¥500.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Supermarket Discounts</strong>
                            <p className="text-gray-400">Go after 7 PM. Bento boxes get "Half Price" (Hangaku) stickers.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="transport">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">03.</span> Transport Hacks
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-2">The Night Bus (Willer Express)</h3>
                        <p className="text-gray-300 mb-4">
                            The Shinkansen is fast but expensive (¥14,000 Tokyo to Osaka). The Night Bus is slow but cheap (¥4,000).
                        </p>
                        <p className="text-sm text-green-400 font-bold">Bonus: You save one night of accommodation!</p>
                    </div>
                </section>

                {/* Chapter 4 */}
                <section id="free">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">04.</span> Free Attractions
                    </h2>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Shrines & Temples:** Most are free to enter (e.g., Meiji Jingu, Fushimi Inari).</li>
                        <li>**Tokyo Metropolitan Government Building:** Free observation deck for views of Tokyo.</li>
                        <li>**Parks:** Yoyogi Park, Ueno Park. Great for people watching.</li>
                        <li>**Walking:** Just walking around neighborhoods like Harajuku or Akihabara costs nothing.</li>
                    </ul>
                </section>

                {/* Chapter 5 */}
                <section id="shopping">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-green-500 mr-4">05.</span> Tax-Free Shopping
                    </h2>
                    <p className="text-gray-300">
                        Bring your passport! If you spend over **¥5,500** at many stores (Don Quijote, Uniqlo, Bic Camera), you get the 10% consumption tax refunded instantly.
                    </p>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-green-900/50 to-slate-900 rounded-2xl p-8 text-center border border-green-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Save Money, Travel More</h3>
                    <p className="text-gray-400 mb-6">
                        Japan is affordable if you know where to look.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
