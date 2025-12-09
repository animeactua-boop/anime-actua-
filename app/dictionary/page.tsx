import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import dictionaryData from '@/data/dictionary.json';
import { DictionaryEntry } from '@/data/types';

export const metadata: Metadata = {
    title: 'Popular Anime Phrases | AnimeActua',
    description: 'Learn the meaning of popular anime catchphrases like Dattebayo, Plus Ultra, and more.',
};

export default function DictionaryIndexPage() {
    // Type assertion for the imported JSON data
    const words: DictionaryEntry[] = dictionaryData as DictionaryEntry[];

    return (
        <div className="min-h-screen bg-slate-900 py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                        Anime <span className="text-red-500">Dictionary</span>
                    </h1>
                    <p className="text-gray-400">
                        Decode the most iconic lines in anime history.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {words.map((entry) => (
                        <Link
                            key={entry.slug}
                            href={`/dictionary/${entry.slug}`}
                            className="block bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-red-500 transition-all hover:shadow-lg group"
                        >
                            <h2 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                                {entry.word}
                            </h2>
                            <p className="text-gray-400 text-sm">
                                {entry.translation}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
