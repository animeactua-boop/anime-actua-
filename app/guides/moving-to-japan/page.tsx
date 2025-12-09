import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
    title: "The Ultimate Guide to Moving & Studying in Japan",
    description: "A complete ebook guide on how to move to Japan, find language schools, get a visa, and settle in.",
};

export default function MovingToJapanGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-red-500">Moving to Japan</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Free Ebook Guide
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    The Ultimate Guide to <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                        Moving & Studying in Japan
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
                    So, you want to live in Japan? You're not alone. This comprehensive guide covers everything from choosing the right visa to finding your first apartment in Tokyo, backed by real data and expert advice.
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Updated: November 2025
                    </div>
                    <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        25 min read
                    </div>
                </div>
            </header>

            {/* Table of Contents */}
            <div className="bg-slate-800 rounded-xl p-8 mb-12 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Table of Contents</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                    {[
                        { id: 'why-japan', title: '1. Why Japan?' },
                        { id: 'visas', title: '2. Understanding Visas' },
                        { id: 'schools', title: '3. Language Schools vs. University' },
                        { id: 'housing', title: '4. Finding Housing' },
                        { id: 'money', title: '5. Cost of Living' },
                        { id: 'work', title: '6. Working in Japan' },
                        { id: 'checklist', title: '7. The Moving Checklist' },
                        { id: 'faq', title: '8. Frequently Asked Questions' },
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
                <section id="why-japan">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">01.</span> Why Japan?
                    </h2>
                    <p className="text-gray-300">
                        Japan offers a unique blend of safety, convenience, and deep cultural history. Whether you are drawn by anime, the food, or the career opportunities, living here is a transformative experience.
                    </p>

                    {/* Stats Box */}
                    <div className="grid md:grid-cols-3 gap-4 my-8">
                        <div className="bg-slate-800 p-6 rounded-xl text-center border border-slate-700">
                            <div className="text-3xl font-bold text-red-500 mb-1">3.2M+</div>
                            <div className="text-sm text-gray-400">Foreign Residents</div>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl text-center border border-slate-700">
                            <div className="text-3xl font-bold text-red-500 mb-1">#9</div>
                            <div className="text-sm text-gray-400">Safest Country (GPI 2024)</div>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl text-center border border-slate-700">
                            <div className="text-3xl font-bold text-red-500 mb-1">85yr</div>
                            <div className="text-sm text-gray-400">Life Expectancy</div>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-red-500 my-6">
                        <h4 className="text-white font-bold mb-2">Pros of Living in Japan</h4>
                        <ul className="list-disc list-inside text-gray-400 space-y-1">
                            <li>Incredibly safe streets, even at night.</li>
                            <li>World-class public transportation (Trains are rarely late).</li>
                            <li>Convenience stores (Konbini) that actually have good food.</li>
                            <li>Rich cultural festivals and history.</li>
                            <li>National Health Insurance covers 70% of medical costs.</li>
                        </ul>
                    </div>
                </section>

                {/* Chapter 2 */}
                <section id="visas">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">02.</span> Understanding Visas
                    </h2>
                    <p className="text-gray-300 mb-8">
                        You cannot just show up and live in Japan. You need a proper status of residence. Here is a breakdown of the most common pathways.
                    </p>

                    <Image
                        src="/images/visa-infographic.png"
                        alt="Infographic comparing Student, Working Holiday, and Work Visas"
                        width={1200}
                        height={675}
                        className="w-full h-auto rounded-xl shadow-lg mb-8 border border-slate-700"
                    />

                    <div className="grid md:grid-cols-2 gap-6 my-8">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Student Visa</h3>
                            <p className="text-sm text-gray-400 mb-4">Best for learning the language.</p>
                            <ul className="text-sm text-gray-300 space-y-2">
                                <li>• Allows you to study long-term (6 months - 2 years).</li>
                                <li>• Can work part-time (28 hours/week).</li>
                                <li>• Requires application through a school.</li>
                                <li>• <strong>Success Rate:</strong> High, if you have funds (~¥2M).</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-white mb-2">Working Holiday Visa</h3>
                            <p className="text-sm text-gray-400 mb-4">For young adventurers.</p>
                            <ul className="text-sm text-gray-300 space-y-2">
                                <li>• Available to citizens of partner countries (UK, Aus, Canada, etc. - NOT USA).</li>
                                <li>• Usually for 1 year.</li>
                                <li>• Allows full-time work and travel.</li>
                                <li>• <strong>Age Limit:</strong> Usually 18-30.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Chapter 3 */}
                <section id="schools">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">03.</span> Language Schools vs. University
                    </h2>

                    <Image
                        src="/images/classroom.png"
                        alt="Illustration of a Japanese language school classroom"
                        width={1200}
                        height={675}
                        className="w-full h-auto rounded-xl shadow-lg mb-8 border border-slate-700"
                    />

                    <p className="text-gray-300">
                        Most people start with a **Japanese Language School**. These are private institutions dedicated to teaching Japanese to foreigners.
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-8 mb-4">How to Choose a School</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>**Intensity:** Do you want to pass JLPT N1 in a year (Spartan style) or enjoy life (Conversation focused)?</li>
                        <li>**Location:** Tokyo is exciting but expensive. Fukuoka or Osaka might be cheaper and friendlier.</li>
                        <li>**Student Mix:** Some schools have many students from specific countries. A diverse mix forces you to speak Japanese.</li>
                    </ul>
                </section>

                {/* Chapter 4 */}
                <section id="housing">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">04.</span> Finding Housing
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Renting an apartment in Japan as a foreigner can be tricky due to guarantors and initial costs.
                    </p>

                    <Image
                        src="/images/share-house.png"
                        alt="Illustration of a modern Japanese share house living room"
                        width={1200}
                        height={675}
                        className="w-full h-auto rounded-xl shadow-lg mb-8 border border-slate-700"
                    />

                    <div className="space-y-6">
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Option A: Share House</h3>
                            <p className="text-gray-400">The easiest option for newcomers.</p>
                            <p className="text-gray-300 mt-2">You get a private room but share kitchen/toilet. Low move-in costs, instant community, and usually foreigner-friendly.</p>
                            <p className="text-sm text-red-400 mt-2 font-bold">Recommended for first 6 months.</p>
                        </div>
                        <div className="border border-slate-700 rounded-lg p-6">
                            <h3 className="text-xl font-bold text-white mb-2">Option B: Private Apartment</h3>
                            <p className="text-gray-400">More privacy, more cost.</p>
                            <p className="text-gray-300 mt-2">Expect to pay "Key Money" (gift money to landlord), Deposit, and Agency Fee. This can total 3-5 months of rent upfront!</p>
                        </div>
                    </div>
                </section>

                {/* Chapter 5 */}
                <section id="money">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">05.</span> Cost of Living
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Japan is not as expensive as people think, especially compared to London or NYC.
                    </p>

                    <Image
                        src="/images/cost-living-chart.png"
                        alt="Chart comparing cost of living in Tokyo vs Osaka"
                        width={1200}
                        height={675}
                        className="w-full h-auto rounded-xl shadow-lg mb-8 border border-slate-700"
                    />

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-600">
                                    <th className="py-3 text-white">Item</th>
                                    <th className="py-3 text-white">Estimated Cost (Monthly)</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Rent (Share House / Tokyo)</td>
                                    <td className="py-3">¥60,000 - ¥80,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Food (Cooking + some eating out)</td>
                                    <td className="py-3">¥30,000 - ¥50,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Transport (Commuter Pass)</td>
                                    <td className="py-3">¥5,000 - ¥10,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Phone / Internet</td>
                                    <td className="py-3">¥3,000 - ¥5,000</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-white">Total</td>
                                    <td className="py-3 font-bold text-red-400">~¥120,000 - ¥150,000 ($800 - $1000 USD)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Chapter 6 */}
                <section id="work">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">06.</span> Working in Japan
                    </h2>
                    <p className="text-gray-300">
                        On a student visa, you can work up to **28 hours per week**. This is called *Arubaito* (Baito).
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-8 mb-4">Common Jobs</h3>
                    <ul className="grid md:grid-cols-2 gap-4">
                        <li className="bg-slate-800 p-4 rounded-lg text-gray-300">
                            <strong className="text-white block mb-1">Konbini Staff</strong>
                            Requires basic Japanese. Good for practicing speaking.
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg text-gray-300">
                            <strong className="text-white block mb-1">English Teaching</strong>
                            High pay, but doesn't help your Japanese skills much.
                        </li>
                        <li className="bg-slate-800 p-4 rounded-lg text-gray-300">
                            <strong className="text-white block mb-1">Restaurant Kitchen</strong>
                            Low language requirement. Hard work.
                        </li>
                    </ul>
                </section>

                {/* Chapter 7 */}
                <section id="checklist">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">07.</span> The Moving Checklist
                    </h2>
                    <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
                        <ul className="space-y-4">
                            {[
                                "6 Months Before: Apply to school & get CoE (Certificate of Eligibility).",
                                "3 Months Before: Apply for Visa at your local embassy.",
                                "1 Month Before: Book flights & temporary accommodation.",
                                "2 Weeks Before: Buy Yen (Cash is King!).",
                                "Arrival Day: Get Residence Card at airport.",
                                "Week 1: Register address at City Hall & get Health Insurance.",
                                "Week 2: Open a Bank Account & get a SIM card."
                            ].map((step, i) => (
                                <li key={i} className="flex items-start">
                                    <input type="checkbox" className="mt-1.5 mr-3 w-5 h-5 rounded border-gray-600 text-red-600 focus:ring-red-500 bg-slate-700" readOnly />
                                    <span className="text-gray-300">{step}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Chapter 8: FAQ */}
                <section id="faq">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-red-500 mr-4">08.</span> Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">Can I bring my pet?</h4>
                            <p className="text-gray-400">Yes, but it is a long process (6+ months) involving microchips, rabies shots, and blood tests. Start early!</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">Do I need to speak Japanese before I go?</h4>
                            <p className="text-gray-400">Not strictly required for language schools, but knowing Hiragana and Katakana is highly recommended to survive the first week.</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">Can I drive in Japan?</h4>
                            <p className="text-gray-400">You can use an International Driving Permit (IDP) for one year. After that, you must convert to a Japanese license.</p>
                        </div>
                    </div>
                </section>

                {/* Sources */}
                <section className="border-t border-slate-800 pt-8 mt-12">
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Official Sources</h4>
                    <ul className="text-xs text-gray-500 space-y-2">
                        <li><a href="https://www.mofa.go.jp/j_info/visit/visa/index.html" target="_blank" className="hover:text-red-400 underline">Ministry of Foreign Affairs of Japan (Visa Info)</a></li>
                        <li><a href="https://www.studyinjapan.go.jp/en/" target="_blank" className="hover:text-red-400 underline">Study in Japan (Official Guide)</a></li>
                    </ul>
                </section>

                {/* CTA */}
                <div className="bg-gradient-to-r from-red-900/50 to-slate-900 rounded-2xl p-8 text-center border border-red-900/50 mt-16">
                    <h3 className="text-2xl font-bold text-white mb-4">Ready to start your journey?</h3>
                    <p className="text-gray-400 mb-6">
                        Don't just dream about it. Start planning today.
                    </p>
                    <PrintButton />
                </div>

            </div>
        </div>
    );
}
