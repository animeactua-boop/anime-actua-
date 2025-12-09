import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { videos } from '@/data/videos';

export const metadata: Metadata = {
    title: 'Learn Japanese by Videos | Anime Actua',
    description: 'Browse our complete library of Japanese learning videos. Topics include grammar, listening practice, vocabulary, and anime breakdowns.',
};

export default function VideosIndexPage() {
    return (
        <div className="min-h-screen bg-slate-900 py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Learn Japanese by <span className="text-red-500">Videos</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-400">
                        Explore our curated collection of video lessons designed to help you master Japanese through immersion and structured practice.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video) => (
                        <Link
                            key={video.id}
                            href={`/video/${video.slug}`}
                            className="group block bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-red-500 transition-all hover:shadow-2xl hover:shadow-red-500/10 flex flex-col"
                        >
                            <div className="aspect-video relative overflow-hidden">
                                <Image
                                    src={video.thumbnail}
                                    alt={video.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2 bg-slate-900/90 backdrop-blur-md text-xs font-bold text-white px-2 py-1 rounded border border-slate-700">
                                    {video.duration}
                                </div>
                                <div className="absolute bottom-2 left-2 bg-red-600 text-xs font-bold text-white px-2 py-1 rounded shadow-lg">
                                    {video.category}
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-red-400 transition-colors">
                                    {video.title}
                                </h3>
                                <p className="text-sm text-gray-400 line-clamp-3 mb-4 flex-grow">
                                    {video.description}
                                </p>
                                <div className="flex items-center text-xs text-slate-500 font-medium pt-4 border-t border-slate-700/50">
                                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    {video.views}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
