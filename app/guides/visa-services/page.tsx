import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
    title: "Visa Services & Legal Help in Japan | Anime Actua",
    description: "A guide to understanding Japanese immigration lawyers (Gyoseishoshi) and when you need professional help for your visa.",
};

export default function VisaServicesGuide() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center text-sm text-gray-400 mb-8">
                <Link href="/guides" className="hover:text-white transition-colors">Guides</Link>
                <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-red-500">Visa Services</span>
            </nav>

            {/* Header */}
            <header className="mb-12 border-b border-slate-700 pb-12">
                <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-wide">
                    Legal Guide
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                    Visa Services & <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                        Legal Help in Japan
                    </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl">
                    Navigating Japanese bureaucracy can be complex. This guide explains when you can do it yourself, and when you should hire a professional Gyoseishoshi.
                </p>
            </header>

            {/* Content */}
            <div className="prose prose-lg prose-invert max-w-none space-y-12">

                <section>
                    <h2 className="text-3xl font-bold text-white mb-6">What is a "Gyoseishoshi"?</h2>

                    <Image
                        src="/images/gyoseishoshi-consultation.png"
                        alt="Professional consultation with a Japanese immigration lawyer"
                        width={1200}
                        height={675}
                        className="w-full h-auto rounded-xl shadow-lg mb-8 border border-slate-700"
                    />

                    <p className="text-gray-300">
                        A <strong>Gyoseishoshi (行政書士)</strong> is a Certified Administrative Procedures Legal Specialist. In Japan, they are the only professionals legally authorized to prepare and submit visa application documents to the Immigration Bureau on your behalf for a fee.
                    </p>
                    <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-blue-500 mt-6">
                        <p className="text-gray-300 italic">
                            "Think of them as your official representative. They know the paperwork, the specific requirements for each visa type, and how to present your case to immigration officials."
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-3xl font-bold text-white mb-6">Do You Need One?</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center">
                                <span className="text-2xl mr-2">✅</span> When to Hire a Pro
                            </h3>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-green-500 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    <span><strong>Business Manager Visa:</strong> Setting up a company involves complex registration and tax paperwork.</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-green-500 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    <span><strong>Complex Cases:</strong> If you have a criminal record or previous visa rejections.</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-green-500 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    <span><strong>Time Savings:</strong> If you can't take time off work to go to the Immigration Bureau (which is always crowded).</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center">
                                <span className="text-2xl mr-2">🛠️</span> When to DIY
                            </h3>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-blue-500 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    <span><strong>Student Visa:</strong> Your language school or university usually handles the Certificate of Eligibility (CoE) for you.</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-blue-500 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    <span><strong>Working Holiday:</strong> You typically must apply in person at the embassy in your home country.</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="w-5 h-5 text-blue-500 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    <span><strong>Standard Work Visa:</strong> Your employer's HR department often supports the application.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-3xl font-bold text-white mb-6">The 4-Step Process</h2>
                    <Image
                        src="/images/visa-process-flow.png"
                        alt="Infographic of the 4-step visa application process"
                        width={1200}
                        height={675}
                        className="w-full h-auto rounded-xl shadow-lg mb-8 border border-slate-700"
                    />
                    <ol className="list-decimal list-inside text-gray-300 space-y-4">
                        <li>
                            <strong className="text-white">Consultation:</strong> You meet with the lawyer to discuss your situation. They assess your eligibility and explain the requirements.
                        </li>
                        <li>
                            <strong className="text-white">Document Collection:</strong> You provide personal documents (passport, degree, etc.), and the lawyer prepares the legal application forms and drafting reasons for application.
                        </li>
                        <li>
                            <strong className="text-white">Submission:</strong> The lawyer submits the application to the Immigration Bureau. You usually do not need to be present.
                        </li>
                        <li>
                            <strong className="text-white">Result:</strong> The lawyer receives the result (new Residence Card or CoE) and delivers it to you.
                        </li>
                    </ol>
                </section>

                <section>
                    <h2 className="text-3xl font-bold text-white mb-6">Estimated Costs</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-600">
                                    <th className="py-3 text-white">Service</th>
                                    <th className="py-3 text-white">Estimated Fee</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-300">
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Consultation (1 hour)</td>
                                    <td className="py-3">¥5,000 - ¥10,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Visa Renewal</td>
                                    <td className="py-3">¥30,000 - ¥50,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Change of Status (e.g., Student to Work)</td>
                                    <td className="py-3">¥80,000 - ¥120,000</td>
                                </tr>
                                <tr className="border-b border-slate-700">
                                    <td className="py-3">Permanent Residency (PR)</td>
                                    <td className="py-3">¥100,000 - ¥150,000</td>
                                </tr>
                                <tr>
                                    <td className="py-3">Business Manager Visa</td>
                                    <td className="py-3">¥250,000+</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="text-sm text-gray-500 mt-4">* These are average market rates. Prices vary by firm and case complexity.</p>
                </section>

                <section>
                    <h2 className="text-3xl font-bold text-white mb-6">Before You Go</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">What to Bring</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>Passport and Residence Card (if you have one).</li>
                                <li>Resume / CV (for work visas).</li>
                                <li>Company details (brochure, website).</li>
                                <li>Any previous rejection letters (Critical!).</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-red-400 mb-4">🚩 Red Flags</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>Guarantees a 100% success rate (No one can guarantee this).</li>
                                <li>Suggests hiding information from Immigration.</li>
                                <li>Fees are suspiciously low or high without explanation.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="border-t border-slate-800 pt-8 mt-12">
                    <h3 className="text-xl font-bold text-white mb-4">Finding a Lawyer</h3>
                    <p className="text-gray-300 mb-4">
                        You can search for registered Gyoseishoshi through their official association websites or by looking for firms that specialize in English support.
                    </p>
                    <ul className="space-y-2">
                        <li>
                            <a href="https://www.gyosei.or.jp/about/language/english" target="_blank" className="text-blue-400 hover:text-blue-300 underline">
                                Japan Federation of Certified Administrative Procedures Legal Specialists Associations
                            </a>
                        </li>
                    </ul>
                </section>

            </div>
        </div>
    );
}
