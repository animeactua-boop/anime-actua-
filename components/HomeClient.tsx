'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AdSense from '@/components/AdSense';
import InfoSections from '@/components/InfoSections';
import LessonList from '@/components/LessonList';
import LessonDetailModal from '@/components/LessonDetailModal';
import { Lesson } from '@/data/lessons';
import { videos } from '@/data/videos';
import TranslatorClient from '@/components/TranslatorClient';

export default function HomeClient() {
    const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

    const handleSelectLesson = (lesson: Lesson) => {
        setSelectedLesson(lesson);
    };

    const handleCloseModal = () => {
        setSelectedLesson(null);
    };

    // Get 3 random videos
    const featuredVideos = React.useMemo(() => {
        // Shuffle and pick 3
        return [...videos].sort(() => 0.5 - Math.random()).slice(0, 3);
    }, []);

    return (
        <>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl sm:tracking-tight lg:text-6xl">
                    Learn Japanese with <span className="text-red-500">Anime</span>
                </h1>
                <p className="mt-5 max-w-xl mx-auto text-xl text-gray-400 mb-8">
                    Your daily source for anime news, interactive lessons, and powerful tools.
                </p>

                {/* Translator Bar - "Search Bar" Style */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-2xl backdrop-blur-sm">
                        <div className="text-left mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                            </svg>
                            <span className="text-gray-300 font-medium">Instant Translator</span>
                        </div>
                        <TranslatorClient initialMode="en-ja" />
                    </div>
                </div>
            </div>

            {/* Popular Tools Section */}
            <div className="mb-16">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">Popular Tools</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <a href="/translator" className="block group">
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-red-500 transition-all shadow-lg group-hover:shadow-red-500/10 h-full">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">AI Translator</h3>
                                <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                                </svg>
                            </div>
                            <p className="text-gray-400">Translate English to Japanese with detailed Kanji breakdowns, grammar notes, and examples.</p>
                        </div>
                    </a>
                    <a href="/japanese-letters" className="block group">
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-red-500 transition-all shadow-lg group-hover:shadow-red-500/10 h-full">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">Kanji & Kana Charts</h3>
                                <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <p className="text-gray-400">Master Hiragana, Katakana, and Kanji with our interactive charts and pronunciation guides.</p>
                        </div>
                    </a>
                </div>
            </div>

            {/* Featured Videos Section */}
            <div className="mb-20">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">Learn Japanese by <span className="text-red-500">Videos</span></h2>
                    <Link href="/video" className="text-sm font-semibold text-red-500 hover:text-red-400 transition-colors flex items-center gap-1">
                        View All
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuredVideos.map((video) => (
                        <Link
                            key={video.id}
                            href={`/video/${video.slug}`}
                            className="group block bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-red-500 transition-all hover:shadow-lg hover:shadow-red-500/10 flex flex-col h-full"
                        >
                            <div className="aspect-video relative overflow-hidden shrink-0">
                                <Image
                                    src={video.thumbnail}
                                    alt={video.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-sm text-xs font-bold text-white px-2 py-1 rounded border border-slate-700">
                                    {video.duration}
                                </div>
                            </div>
                            <div className="p-5 flex flex-col flex-grow">
                                <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-red-400 transition-colors">
                                    {video.title}
                                </h3>
                                <p className="text-sm text-gray-400 line-clamp-3 mt-auto">
                                    {video.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="my-12">
                <AdSense
                    client="ca-pub-8209081290130316"
                    slot="6674582341"
                    style={{ display: 'block', textAlign: 'center' }}
                    layout="in-article"
                    format="fluid"
                />
            </div>

            <InfoSections />
            <LessonList onSelectLesson={handleSelectLesson} />
            {selectedLesson && (
                <LessonDetailModal
                    lesson={selectedLesson}
                    onClose={handleCloseModal}
                />
            )}

            {/* About Us Section - At Bottom */}
            <div className="mt-20 mb-12 bg-slate-800/60 rounded-2xl p-8 md:p-12 border border-slate-700/50 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h2 className="text-3xl font-bold text-white mb-6 relative z-10">About <span className="text-red-500">Anime Actua</span></h2>
                <div className="prose prose-invert max-w-none text-gray-300 relative z-10">
                    <p className="text-lg leading-relaxed">
                        Welcome to <strong>Anime Actua</strong>, the ultimate bridge between your passion for anime and mastering the Japanese language.
                        We believe that learning shouldn't be a chore—it should be an adventure.
                    </p>
                    <p className="mt-4 text-lg leading-relaxed">
                        Our platform combines the latest anime updates with practical language lessons derived directly from the shows you love.
                        Whether you're just starting with Hiragana or analyzing complex subtitles, our tools like the
                        <Link href="/translator" className="text-red-400 hover:text-red-300 mx-1">AI Translator</Link>
                        and
                        <Link href="/japanese-letters" className="text-red-400 hover:text-red-300 mx-1">Chart Resources</Link>
                        are designed to accelerate your fluency. Join our community and turn your binge-watching into a productive learning experience!
                    </p>
                </div>
            </div>
        </>
    );
}
