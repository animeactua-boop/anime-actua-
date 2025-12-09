'use client';

import React, { useState, useEffect } from 'react';
import { translateText } from '@/app/translator/actions';

interface TranslationResult {
    translation: string;
    romaji: string;
    breakdown: { word: string; reading: string; meaning: string; romaji: string }[];
    grammar: string;
    examples: { japanese: string; romaji: string; english: string }[];
    isFallback?: boolean;
}

interface TranslatorClientProps {
    initialMode: 'en-ja' | 'ja-en';
}

export default function TranslatorClient({ initialMode }: TranslatorClientProps) {
    const [inputText, setInputText] = useState('');
    const [result, setResult] = useState<TranslationResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

    const isJaEn = initialMode === 'ja-en';

    // Load voices when component mounts
    useEffect(() => {
        const loadVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            setVoices(availableVoices);
        };

        loadVoices();

        // Chrome loads voices asynchronously
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }
    }, []);

    const handleSpeak = (text: string) => {
        if (!('speechSynthesis' in window)) {
            console.error("Text-to-speech not supported");
            return;
        }

        // Cancel any current speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        // If translating TO English (ja-en), the result is English.
        // If translating TO Japanese (en-ja), the result is Japanese.
        utterance.lang = isJaEn ? 'en-US' : 'ja-JP';

        // Get fresh voices
        const currentVoices = window.speechSynthesis.getVoices();

        let voice;
        if (isJaEn) {
            voice = currentVoices.find(v => v.lang.includes('en'));
        } else {
            voice = currentVoices.find(v => v.name.includes('Google') && v.lang.includes('ja'))
                || currentVoices.find(v => v.lang.includes('ja') || v.lang.includes('JP'));
        }

        if (voice) {
            utterance.voice = voice;
        }

        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    // Persistent Cache
    const [cache, setCache] = useState<Record<string, TranslationResult>>({});

    // Load cache from localStorage on mount
    useEffect(() => {
        try {
            const savedCache = localStorage.getItem('translation_cache');
            if (savedCache) {
                setCache(JSON.parse(savedCache));
            }
        } catch (e) {
            console.warn('Failed to load translation cache', e);
        }
    }, []);

    const handleTranslate = async () => {
        if (!inputText.trim()) return;

        const trimmedText = inputText.trim();
        // Check cache first
        const cacheKey = `${isJaEn ? 'ja' : 'en'}:${trimmedText.toLowerCase()}`;

        if (cache[cacheKey]) {
            console.log("Using cached translation for:", trimmedText);
            setResult(cache[cacheKey]);
            return;
        }

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const targetLang = isJaEn ? 'en' : 'ja';
            const data = await translateText(trimmedText, targetLang);
            setResult(data);

            // Update cache and persist to localStorage
            setCache(prev => {
                const newCache = { ...prev, [cacheKey]: data };
                try {
                    // Simple size limit: If cache gets too big (> 5MB roughly, or just count keys), trim it? 
                    // For now, let's just save. Browsers usually have 5MB limit. 
                    // We can be safer by only keeping last 50 items if we wanted, but object iteration is tricky.
                    // Let's rely on standard storage for now.
                    localStorage.setItem('translation_cache', JSON.stringify(newCache));
                } catch (e) {
                    console.warn('Failed to save translation cache', e);
                }
                return newCache;
            });
        } catch (err) {
            setError('Failed to translate. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
                    {isJaEn ? 'Japanese to English' : 'English to Japanese'} <span className="text-red-500">Translator</span>
                </h1>
                <p className="mt-3 text-gray-400">
                    Free AI Translator with Kanji details, Romaji, and Grammar explanations.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-4">
                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                        <label htmlFor="input" className="block text-sm font-medium text-gray-300 mb-2">
                            {isJaEn ? 'Japanese Text' : 'English Text'}
                        </label>
                        <textarea
                            id="input"
                            rows={6}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                            placeholder={isJaEn ? "Enter Japanese text..." : "Enter text to translate..."}
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                                    handleTranslate();
                                }
                            }}
                        />
                        <div className="flex justify-between items-center mt-4">
                            <span className="text-xs text-gray-500">{inputText.length} chars</span>
                            <button
                                onClick={handleTranslate}
                                disabled={loading || !inputText.trim()}
                                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Translating...
                                    </>
                                ) : (
                                    'Translate'
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                        <h3 className="text-lg font-bold text-white mb-2">Tips</h3>
                        <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                            <li>Press <kbd className="bg-slate-700 px-1 rounded">Ctrl</kbd> + <kbd className="bg-slate-700 px-1 rounded">Enter</kbd> to translate quickly.</li>
                            <li>Try simple sentences first to understand the structure.</li>
                            <li>The AI provides context and grammar points to help you learn.</li>
                        </ul>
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
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                            </svg>
                            <p>Translation results will appear here</p>
                        </div>
                    )}

                    {result && (
                        <div className="space-y-6 animate-fadeIn">
                            {/* Main Translation */}
                            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-xs font-bold text-red-400 uppercase tracking-wider">Translation</h2>
                                    <div className="flex items-center gap-2">
                                        {result.isFallback && (
                                            <span className="bg-yellow-500/20 text-yellow-300 text-xs px-2 py-1 rounded border border-yellow-500/50">
                                                Offline Result
                                            </span>
                                        )}
                                        <button
                                            onClick={() => handleSpeak(result.translation)}
                                            className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-slate-700"
                                            title="Listen"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div className="text-3xl font-bold text-white mb-2">{result.translation}</div>
                                <div className="text-lg text-gray-400 font-mono">{result.romaji}</div>
                            </div>

                            {/* Breakdown */}
                            {result.breakdown && result.breakdown.length > 0 && (
                                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                                    <h2 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-4">Word Breakdown</h2>
                                    <div className="grid gap-3">
                                        {result.breakdown.map((item, index) => (
                                            <div key={index} className="flex items-center justify-between bg-slate-900/50 p-3 rounded-lg">
                                                <div>
                                                    <div className="text-lg font-bold text-white">{item.word}</div>
                                                    <div className="text-xs text-gray-500">{item.reading}</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-sm text-gray-300">{item.meaning}</div>
                                                    <div className="text-xs text-gray-500 font-mono">{item.romaji}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Grammar */}
                            {result.grammar && (
                                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                                    <h2 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">Grammar Notes</h2>
                                    <p className="text-gray-300 leading-relaxed">{result.grammar}</p>
                                </div>
                            )}

                            {/* Examples */}
                            {result.examples && result.examples.length > 0 && (
                                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                                    <h2 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-4">Example Sentences</h2>
                                    <div className="space-y-4">
                                        {result.examples.map((ex, index) => (
                                            <div key={index} className="border-l-2 border-red-500 pl-4 py-1">
                                                <div className="text-white font-medium mb-1">{ex.japanese}</div>
                                                <div className="text-xs text-gray-500 font-mono mb-1">{ex.romaji}</div>
                                                <div className="text-sm text-gray-300 italic">{ex.english}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
