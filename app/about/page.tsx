'use client';

import React from 'react';
import Image from 'next/image';

export default function AboutPage() {
    return (
        <div className="w-full">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                    About <span className="text-red-500">Anime Actua</span>
                </h1>
                <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                    Bridging the gap between anime fandom and Japanese language mastery.
                </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-20">
                {/* Mission Section */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-6 border-l-4 border-red-500 pl-4">Our Mission</h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-4">
                            We believe that the best way to learn a language is through content you love. For millions of people around the world, that content is anime.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            Anime Actua was founded to create a seamless learning experience where you can watch your favorite shows and actually understand what's being said, without relying solely on subtitles. We combine structured lessons with real-world examples from popular series.
                        </p>
                    </div>
                    <div className="relative h-64 md:h-full min-h-[300px] rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="https://placehold.co/600x400/1e293b/e2e8f0?text=Learning+Together"
                            alt="Students learning together"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </section>

                {/* Team Section */}
                <section>
                    <h2 className="text-3xl font-bold text-white mb-10 text-center">Meet the Team</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: "Yuki Tanaka", role: "Founder & Lead Teacher", image: "https://placehold.co/300x300/1e293b/e2e8f0?text=Yuki" },
                            { name: "Alex Chen", role: "Curriculum Developer", image: "https://placehold.co/300x300/1e293b/e2e8f0?text=Alex" },
                            { name: "Sarah Miller", role: "Community Manager", image: "https://placehold.co/300x300/1e293b/e2e8f0?text=Sarah" }
                        ].map((member, index) => (
                            <div key={index} className="bg-slate-800/50 p-6 rounded-xl text-center hover:bg-slate-800 transition-colors">
                                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-slate-700">
                                    <Image src={member.image} alt={member.name} fill className="object-cover" sizes="128px" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                                <p className="text-red-400 font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section className="bg-slate-800 rounded-2xl p-8 md:p-12">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-white mb-4">Get in Touch</h2>
                        <p className="text-gray-400">Have questions or suggestions? We'd love to hear from you.</p>
                    </div>

                    <form className="max-w-xl mx-auto space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                placeholder="How can we help?"
                            ></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors shadow-lg hover:shadow-red-600/20">
                            Send Message
                        </button>
                    </form>
                </section>
            </div>
        </div>
    );
}
