'use client';

import React, { useState } from 'react';
import { PlayIcon } from '@/components/icons';
import Image from 'next/image';

interface Video {
    id: number;
    title: string;
    description: string;
    thumbnail: string;
    duration: string;
    views: string;
    category: string;
    url: string;
}

interface VideoCardProps {
    video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsPlaying(true);
    };

    const getVideoId = (url: string) => {
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/);
        return match ? match[1] : null;
    };

    const videoId = getVideoId(video.url);

    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border border-slate-700 flex flex-col h-full">
            <div className="relative aspect-video bg-black">
                {isPlaying && videoId ? (
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                        title={video.title}
                        className="w-full h-full absolute inset-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <div onClick={handlePlay} className="cursor-pointer w-full h-full relative group/thumbnail">
                        <Image
                            src={video.thumbnail}
                            alt={video.title}
                            fill
                            className="object-cover group-hover/thumbnail:opacity-75 transition-opacity"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/thumbnail:opacity-100 transition-opacity">
                            <div className="bg-red-600 rounded-full p-3 shadow-lg transform scale-0 group-hover/thumbnail:scale-100 transition-transform duration-300">
                                <PlayIcon />
                            </div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                            {video.duration}
                        </div>
                    </div>
                )}
            </div>
            <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">{video.category}</span>
                    <span className="text-xs text-gray-500">{video.views}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-red-400 transition-colors">
                    {video.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-1">
                    {video.description}
                </p>
                <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors"
                >
                    <svg className="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                    Watch on YouTube
                </a>
            </div>
        </div>
    );
}
