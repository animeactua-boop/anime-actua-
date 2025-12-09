'use client';

import React, { useState } from 'react';
import { translateText } from '@/app/translator/actions';

interface TranslationResult {
    translation: string;
    romaji: string;
    breakdown: { word: string; reading: string; meaning: string; romaji: string }[];
}

export default function FuriganaPage() {
    const [inputText, setInputText] = useState('');
    const [result, setResult] = useState<TranslationResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!inputText.trim()) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            // We reuse the translate action but the prompt will be handled by the backend 
            // or we can just use the breakdown which contains readings.
            // For now, let's use the existing action and focus on the breakdown/reading aspect.
            // Ideally we would have a specific action for this, but the translator returns readings.
            const data = await translateText(inputText);
            setResult(data);
        } catch (err) {
            setError('Failed to generate furigana. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
                    Furigana <span className="text-red-500">Generator</span>
                </h1>
                <p className="mt-3 text-gray-400">
                    Add reading aids (Furigana) to Japanese text and Kanji.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-4">
                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                        <label htmlFor="input" className="block text-sm font-medium text-gray-300 mb-2">Japanese Text</label>
                        <textarea
                            id="input"
                            rows={6}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                            placeholder="Enter Japanese text (e.g., 私は日本語を勉強しています)"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                        />
                        <div className="flex justify-between items-center mt-4">
                            <span className="text-xs text-gray-500">{inputText.length} chars</span>
                            <button
                                onClick={handleGenerate}
                                disabled={loading || !inputText.trim()}
                                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                            >
                                {loading ? 'Generating...' : 'Add Furigana'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Output Section */}
                <div className="space-y-6">
                    {error && (
                        <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-4 rounded-xl">
                            {error}
                        </div>
                    )}

                    {!result && !loading && !error && (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-slate-700 rounded-xl p-12">
                            <p>Result will appear here</p>
                        </div>
                    )}

                    {result && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                                <h2 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-4">Readings</h2>
                                <div className="flex flex-wrap gap-2 text-2xl leading-loose">
                                    {result.breakdown.map((item, index) => (
                                        <div key={index} className="flex flex-col items-center mx-1">
                                            <span className="text-xs text-red-400 mb-1">{item.reading}</span>
                                            <span className="text-white">{item.word}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-6 border-t border-slate-700">
                                    <h3 className="text-sm font-bold text-gray-400 mb-2">Romaji</h3>
                                    <p className="text-lg text-white font-mono">{result.romaji}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
