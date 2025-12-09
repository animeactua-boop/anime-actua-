import Link from 'next/link';
import { kanjiList } from '@/data/kanji';

export const metadata = {
    title: 'Kanji Learning Tools | Anime Actua',
    description: 'Master Japanese Kanji with our comprehensive lists organized by JLPT levels.',
};

export default function KanjiPage() {
    const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];

    return (
        <div className="space-y-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-white">Japanese Kanji Learning Tools</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Master the 2,000+ Jōyō Kanji required for fluency. Start by choosing your JLPT level below.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {levels.map((level) => {
                    const count = kanjiList.filter(k => k.jlptLevel === level).length;
                    return (
                        <Link
                            key={level}
                            href={`/kanji/jlpt/${level}`}
                            className="group relative overflow-hidden rounded-xl bg-slate-800 p-6 hover:bg-slate-700 transition-all duration-300 border border-slate-700 hover:border-red-500"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="text-6xl font-black text-white">
                                    {level}
                                </span>
                            </div>

                            <div className="relative z-10 space-y-4">
                                <h2 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                                    JLPT {level}
                                </h2>
                                <p className="text-gray-400">
                                    {level === 'N5' && 'Beginner level. Basic kanji for numbers, time, and daily life.'}
                                    {level === 'N4' && 'Basic level. Kanji for wider daily topics and simple reading.'}
                                    {level === 'N3' && 'Intermediate level. Kanji for everyday situations and specific topics.'}
                                    {level === 'N2' && 'Pre-Advanced. Kanji for newspapers, magazines, and general business.'}
                                    {level === 'N1' && 'Advanced. Kanji for complex abstract ideas and academic texts.'}
                                </p>
                                <div className="flex items-center text-sm text-gray-500">
                                    <span className="bg-slate-900 px-2 py-1 rounded text-xs font-mono">
                                        {count} Kanji Available
                                    </span>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            <div className="mt-12 bg-slate-900/50 rounded-xl p-8 border border-slate-800">
                <h2 className="text-2xl font-bold text-white mb-4">Why Learn Kanji?</h2>
                <div className="grid md:grid-cols-2 gap-8 text-gray-300">
                    <div>
                        <h3 className="text-lg font-semibold text-red-400 mb-2">Essential for Reading</h3>
                        <p>Kanji make up the core meaning of written Japanese. Knowing them allows you to read signs, menus, manga, and websites.</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-red-400 mb-2">Vocabulary Building</h3>
                        <p>Most Japanese words are combinations of Kanji. Learning one character often unlocks the meaning of dozens of words.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
