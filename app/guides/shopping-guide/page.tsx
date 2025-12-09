import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Shopping in Japan Guide: What to Buy & Where | Anime Actua",
    description: "The ultimate shopping guide. Don Quijote, Daiso, Skincare, and Anime Merch. Plus a guide to Tax-Free shopping refunds.",
    keywords: ["Shopping in Japan", "Don Quijote", "Japanese Skincare", "Anime Merch", "Tax Free Japan", "Souvenirs Japan"],
};

export default function ShoppingGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-pink-500">Shopping Guide</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Shopping Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Shopping in Japan: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-fuchsia-600">
                        Souvenirs & Skincare
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Bring an empty suitcase. From high-tech gadgets to ¥100 snacks, shopping in Japan is an event in itself.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: Tax Free Info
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
                        { id: 'stores', title: '1. Must-Visit Stores' },
                        { id: 'skincare', title: '2. Skincare & Cosmetics' },
                        { id: 'snacks', title: '3. Snacks (KitKats)' },
                        { id: 'anime', title: '4. Anime Merch' },
                        { id: 'taxfree', title: '5. Tax-Free Refund Guide' },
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
                <section id="stores">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">01.</span> Must-Visit Stores
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Don Quijote (Donki)</h3>
                            <p className="text-gray-400">Chaos incarnate. Everything from snacks to luxury watches. Open late (often 24/7).</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Daiso / Seria</h3>
                            <p className="text-gray-400">¥100 shops. Amazing quality for the price. Great for kitchenware and stationery.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Loft / Tokyu Hands</h3>
                            <p className="text-gray-400">High-quality lifestyle goods, stationery, and beauty products.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Uniqlo / GU</h3>
                            <p className="text-gray-400">Cheaper than overseas. Look for the massive flagship store in Ginza.</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="skincare">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">02.</span> Skincare & Cosmetics
                    </h2>
                    <p className="text-gray-300 mb-4">
                        Japanese drugstores (Matsumoto Kiyoshi) are goldmines.
                    </p>
                    <ul className="space-y-4">
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Sunscreen</strong>
                            <p className="text-gray-400">Biore UV Aqua Rich. Light, non-greasy, and cheap.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Cleansers</strong>
                            <p className="text-gray-400">Perfect Whip. You will see it everywhere.</p>
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg">
                            <strong className="text-white block text-lg">Sheet Masks</strong>
                            <p className="text-gray-400">LuLuLun masks. Buy the bulk packs.</p>
                        </li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="snacks">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">03.</span> Snacks (KitKats)
                    </h2>
                    <p className="text-gray-300">
                        Japan has over 300 flavors of KitKats. Matcha, Sake, Wasabi, Strawberry Cheesecake. They make the perfect souvenir.
                    </p>
                    <p className="text-gray-300 mt-2">
                        **Other picks:** Pocky, Royce Chocolate (buy at airport), Tokyo Banana.
                    </p>
                </section>

                {/* Chapter 4 */}
                <section id="anime">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">04.</span> Anime Merch
                    </h2>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-bold text-white mb-2">Where to buy?</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>**Akihabara:** For figures and general otaku goods.</li>
                            <li>**Nakano Broadway:** For vintage and rare collectibles.</li>
                            <li>**Ikebukuro (Otome Road):** For female-oriented anime/manga.</li>
                            <li>**Pokemon Center:** Located in major cities (Shibuya, Ikebukuro).</li>
                            <li>**Jump Shop:** For Shonen Jump merch (One Piece, JJK, Naruto).</li>
                        </ul>
                    </div>
                </section>

                {/* Chapter 5 */}
                <section id="taxfree">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-pink-500 mr-4">05.</span> Tax-Free Refund Guide
                    </h2>
                    <div className="bg-pink-900/20 p-6 rounded-xl border border-pink-900/50">
                        <ol className="list-decimal list-inside text-gray-300 space-y-3">
                            <li>Look for the **"Japan Tax-Free Shop"** logo.</li>
                            <li>Spend over **¥5,500** (excluding tax) in one day at that store.</li>
                            <li>Present your **Passport** at the cashier (copies not accepted).</li>
                            <li>Pay the tax-free price instantly (or get a cash refund at a service counter).</li>
                            <li>**DO NOT open the sealed bag** until you leave Japan (for consumables like food/cosmetics).</li>
                        </ol>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-pink-900/50 to-slate-900 rounded-2xl p-8 text-center border border-pink-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Shop 'til You Drop</h3>
                    <p className="text-gray-400 mb-6">
                        Just make sure you check your airline's baggage allowance.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
