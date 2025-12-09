import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "Japan SIM Card vs Pocket WiFi: Best Internet Options (2025) | Anime Actua",
    description: "Don't get stuck offline. We compare eSims (Ubigi, Airalo), physical SIM cards, and Pocket WiFi rentals. Speed tests and price comparison.",
    keywords: ["Japan SIM Card", "Pocket WiFi Japan", "eSIM Japan", "Ubigi vs Airalo", "Japan Internet"],
};

export default function ConnectivityGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-blue-500">Connectivity</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Utility Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Japan Connectivity: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-600">
                        SIM vs Pocket WiFi
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    Free WiFi in Japan is getting better, but it's still not reliable enough for navigation. You NEED your own connection. Here are the best options.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: eSIM Reviews
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        { id: 'esim', title: '1. eSIM (Best Overall)' },
                        { id: 'pocketwifi', title: '2. Pocket WiFi (Best for Groups)' },
                        { id: 'physical', title: '3. Physical SIM' },
                        { id: 'comparison', title: '4. Price Comparison' },
                    ].map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="text-blue-400 hover:text-blue-300 transition-colors flex items-center group">
                                <span className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center mr-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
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
                <section id="esim">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-blue-500 mr-4">01.</span> eSIM (Best Overall)
                    </h2>
                    <p className="text-gray-300 mb-4">
                        If your phone is unlocked and supports eSIM (iPhone XS or newer), this is the easiest option. No physical card to lose, instant activation.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Ubigi</h3>
                            <p className="text-gray-400">Best coverage (Docomo network). Fast and reliable. App is easy to use.</p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Airalo</h3>
                            <p className="text-gray-400">Very popular, slightly cheaper than Ubigi, but sometimes slower (Softbank network).</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="pocketwifi">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-blue-500 mr-4">02.</span> Pocket WiFi (Best for Groups)
                    </h2>
                    <p className="text-gray-300 mb-4">
                        A small router you carry with you. Connect up to 10 devices.
                    </p>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Pros:** Unlimited data (usually), shareable with friends/family, works with locked phones.</li>
                        <li>**Cons:** Another device to charge and carry. Pick up/return at airport required.</li>
                        <li>**Recommended:** Ninja WiFi or Sakura Mobile.</li>
                    </ul>
                </section>

                {/* Chapter 3 */}
                <section id="physical">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-blue-500 mr-4">03.</span> Physical SIM
                    </h2>
                    <p className="text-gray-300">
                        Good if your phone is unlocked but doesn't support eSIM. You can buy these at Bic Camera or Yodobashi Camera in Japan, or order online (Mobal, Sakura Mobile) to pick up at the airport.
                    </p>
                </section>

                {/* Chapter 4 */}
                <section id="comparison">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-blue-500 mr-4">04.</span> Price Comparison (10 Days)
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-600">
                                    <th className="py-3 text-white">Option</th>
                                    <th className="py-3 text-white">Data</th>
                                    <th className="py-3 text-white">Approx Price</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-blue-400">Ubigi (eSIM)</td>
                                    <td className="py-3">10GB</td>
                                    <td className="py-3">$17 USD</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-blue-400">Airalo (eSIM)</td>
                                    <td className="py-3">10GB</td>
                                    <td className="py-3">$18 USD</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3 font-bold text-white">Pocket WiFi</td>
                                    <td className="py-3">Unlimited</td>
                                    <td className="py-3">$60 USD</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-white">Physical SIM</td>
                                    <td className="py-3">Unlimited</td>
                                    <td className="py-3">$40 USD</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-blue-900/50 to-slate-900 rounded-2xl p-8 text-center border border-blue-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Stay Connected</h3>
                    <p className="text-gray-400 mb-6">
                        Google Maps is your best friend in Japan. Don't lose it.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
