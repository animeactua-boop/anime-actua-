import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { videos } from '@/data/videos';

// Helper to extract YouTube ID from URL
const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
};

// Generate static params for cleaner export if needed, though this is dynamic
export async function generateStaticParams() {
    return videos.map((video) => ({
        slug: video.slug,
    }));
}

// SEO Metadata Generator
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const video = videos.find((v) => v.slug === slug);

    if (!video) {
        return {
            title: 'Video Not Found - Anime Actua',
        };
    }

    return {
        title: `${video.title} | Learn Japanese with Anime`,
        description: video.description,
        openGraph: {
            title: video.title,
            description: video.description,
            type: 'video.other',
            url: `https://animeactua.com/video/${video.slug}`,
            images: [
                {
                    url: video.thumbnail,
                    width: 1280,
                    height: 720,
                    alt: video.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: video.title,
            description: video.description,
            images: [video.thumbnail],
        },
    };
}

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const video = videos.find((v) => v.slug === slug);

    if (!video) {
        notFound();
    }

    const youtubeId = getYoutubeId(video.url);
    const publishDate = new Date().toISOString(); // Ideally this would come from data

    // JSON-LD Structured Data for VideoObject
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: video.title,
        description: video.description,
        thumbnailUrl: [video.thumbnail],
        uploadDate: publishDate,
        duration: `PT${video.duration.replace(':', 'M')}S`, // Approximation for demo, assumes MM:SS format mostly
        contentUrl: video.url,
        embedUrl: `https://www.youtube.com/embed/${youtubeId}`,
        interactionStatistic: {
            '@type': 'InteractionCounter',
            interactionType: { '@type': 'WatchAction' },
            userInteractionCount: parseInt(video.views.replace(/[^0-9]/g, '')) * (video.views.includes('M') ? 1000000 : video.views.includes('K') ? 1000 : 1),
        },
    };

    // Get related videos (random 3 excluding current)
    const relatedVideos = videos
        .filter(v => v.id !== video.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

    return (
        <div className="min-h-screen bg-slate-900 py-24 px-4 sm:px-6 lg:px-8">
            {/* Structured Data Script */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="max-w-7xl mx-auto">
                <nav className="flex mb-8 text-gray-400 text-sm">
                    <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/video" className="hover:text-red-500 transition-colors">Videos</Link>
                    <span className="mx-2">/</span>
                    <span className="text-white truncate max-w-[200px] sm:max-w-md">{video.title}</span>
                </nav>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <article className="lg:col-span-2">
                        {/* Video Player */}
                        <div className="aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-700 mb-6">
                            {youtubeId ? (
                                <iframe
                                    className="w-full h-full"
                                    src={`https://www.youtube.com/embed/${youtubeId}`}
                                    title={video.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    Video not available
                                </div>
                            )}
                        </div>

                        {/* Video Details */}
                        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">{video.title}</h1>

                            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6 border-b border-slate-700 pb-6">
                                <span className="flex items-center gap-1" title="Views">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    {video.views}
                                </span>
                                <span className="flex items-center gap-1" title="Duration">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {video.duration}
                                </span>
                                <span className="bg-slate-700 text-red-300 px-2 py-0.5 rounded text-xs font-semibold">
                                    {video.category}
                                </span>
                            </div>

                            <div className="prose prose-invert max-w-none text-gray-300">
                                <p>{video.description}</p>
                                <p className="mt-4 text-sm text-gray-500">
                                    Optimize your Japanese learning with this video lesson. Focus on the pronunciation and vocabulary used in context.
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                <Link
                                    href={video.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-center font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                                    </svg>
                                    Watch on YouTube
                                </Link>
                                <Link
                                    href="/"
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-center font-bold py-3 px-6 rounded-lg transition-colors"
                                >
                                    Back to Home
                                </Link>
                            </div>
                        </div>
                    </article>

                    {/* Sidebar / Related Videos */}
                    <aside className="lg:col-span-1">
                        <h2 className="text-xl font-bold text-white mb-6">More Japanese Lessons</h2>
                        <div className="space-y-4">
                            {relatedVideos.map((relatedVideo) => (
                                <Link
                                    key={relatedVideo.id}
                                    href={`/video/${relatedVideo.slug}`}
                                    className="block bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-red-500 transition-all hover:shadow-lg group"
                                >
                                    <div className="aspect-video relative">
                                        <Image
                                            src={relatedVideo.thumbnail}
                                            alt={relatedVideo.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute bottom-2 right-2 bg-black/80 text-xs font-bold text-white px-2 py-1 rounded">
                                            {relatedVideo.duration}
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold text-white text-sm line-clamp-2 group-hover:text-red-400 transition-colors">
                                            {relatedVideo.title}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                                            <span>{relatedVideo.views}</span>
                                            <span>•</span>
                                            <span>{relatedVideo.category}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
