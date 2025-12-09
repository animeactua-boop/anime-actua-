import { kanjiList, Kanji } from '@/data/kanji';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
    params: Promise<{
        level: string;
    }>;
}

export async function generateStaticParams() {
    return ['N5', 'N4', 'N3', 'N2', 'N1'].map((level) => ({
        level: level,
    }));
}

export async function generateMetadata({ params }: Props) {
    const { level: rawLevel } = await params;
    const level = rawLevel.toUpperCase();
    return {
        title: `JLPT ${level} Kanji List | Anime Actua`,
        description: `Study list for JLPT ${level} Kanji. Readings, meanings, and example words.`,
    };
}

export default async function JLPTLevelPage({ params }: Props) {
    const { level: rawLevel } = await params;
    const level = rawLevel.toUpperCase();
    const validLevels = ['N5', 'N4', 'N3', 'N2', 'N1'];

    if (!validLevels.includes(level)) {
        notFound();
    }

    const kanjiForLevel = kanjiList.filter(k => k.jlptLevel === level);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <Link href="/kanji" className="text-sm text-red-400 hover:text-red-300 mb-2 inline-block">
                        ← Back to Levels
                    </Link>
                    <h1 className="text-3xl font-bold text-white">JLPT {level} Kanji List</h1>
                    <p className="text-gray-400 mt-1">
                        {kanjiForLevel.length} characters found
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {kanjiForLevel.map((kanji) => (
                    <KanjiCard key={kanji.character} kanji={kanji} />
                ))}
            </div>
        </div>
    );
}

function KanjiCard({ kanji }: { kanji: Kanji }) {
    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-slate-600 transition-colors">
            <div className="p-4 flex gap-4">
                <div className="flex-shrink-0 w-24 h-24 bg-slate-100 rounded-lg flex items-center justify-center text-6xl font-serif text-slate-900">
                    {kanji.character}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="mb-2">
                        <h3 className="text-lg font-bold text-white truncate">
                            {kanji.meanings.join(', ')}
                        </h3>
                    </div>

                    <div className="space-y-1 text-sm">
                        <div className="flex gap-2">
                            <span className="text-gray-500 w-12 flex-shrink-0">On:</span>
                            <span className="text-red-300 font-medium truncate">
                                {kanji.onyomi.join(', ') || '-'}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-gray-500 w-12 flex-shrink-0">Kun:</span>
                            <span className="text-green-300 font-medium truncate">
                                {kanji.kunyomi.join(', ') || '-'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900/50 px-4 py-3 border-t border-slate-700">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Common Words</p>
                <div className="space-y-2">
                    {kanji.examples.slice(0, 2).map((ex, i) => (
                        <div key={i} className="flex justify-between items-baseline text-sm">
                            <span className="text-white font-medium">{ex.word}</span>
                            <span className="text-gray-400 text-xs ml-2 truncate max-w-[60%]">
                                {ex.reading}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
