import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact Us | Anime Actua',
    description: 'Get in touch with the Anime Actua team. We love hearing from fellow anime fans!',
};

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-4xl font-bold text-white mb-8 text-center">Contact Us</h1>

            <div className="bg-slate-900 rounded-xl p-8 border border-slate-800 shadow-lg">
                <p className="text-gray-300 mb-8 text-lg text-center">
                    Have a question, suggestion, or just want to talk about anime? We'd love to hear from you!
                </p>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-bold text-red-500 mb-2">Email Us</h3>
                            <p className="text-gray-400">
                                For general inquiries and support:<br />
                                <a href="mailto:contact@animeactua.com" className="text-white hover:underline">contact@animeactua.com</a>
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-red-500 mb-2">Social Media</h3>
                            <p className="text-gray-400 mb-2">Follow us for the latest updates:</p>
                            <div className="flex space-x-4">
                                <a href="https://x.com/animeactua" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">X (Twitter)</a>
                                <a href="https://web.facebook.com/AnimeActua/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
                                <a href="https://www.instagram.com/animeactua" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
                            </div>
                        </div>
                    </div>

                    <div>
                        <form className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="What's on your mind?"
                                ></textarea>
                            </div>
                            <button
                                type="button"
                                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
