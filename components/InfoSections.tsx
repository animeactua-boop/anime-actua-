import React from 'react';

const InfoSections: React.FC = () => (
    <div className="my-20 space-y-16 text-center">
        {/* Section 1: Latest News */}
        <div>
            <h2 className="text-3xl font-bold text-white mb-8 border-b-2 border-red-500 pb-2 inline-block">Latest News</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="bg-slate-800/50 p-6 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer">
                    <h3 className="font-bold text-xl text-red-400 mb-2">New Season of 'Shadow Strikers' Announced!</h3>
                    <p className="text-gray-400 text-sm">Fans are buzzing as the final season is slated for a Winter 2025 release. Get all the details here.</p>
                </div>
                <div className="bg-slate-800/50 p-6 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer">
                    <h3 className="font-bold text-xl text-red-400 mb-2">'Cyber Ronin' Movie Breaks Box Office Records</h3>
                    <p className="text-gray-400 text-sm">The prequel movie has surpassed all expectations, becoming one of the highest-grossing anime films of all time.</p>
                </div>
                <div className="bg-slate-800/50 p-6 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer">
                    <h3 className="font-bold text-xl text-red-400 mb-2">Legendary Director Hints at One More Film</h3>
                    <p className="text-gray-400 text-sm">The iconic director might be coming out of retirement again, according to sources close to Studio Nova.</p>
                </div>
            </div>
        </div>

        {/* Section 2: Quick Poll */}
        <div>
            <h2 className="text-3xl font-bold text-white mb-8 border-b-2 border-red-500 pb-2 inline-block">Community Poll</h2>
            <div className="bg-slate-800/50 p-6 rounded-lg max-w-2xl mx-auto text-left">
                <p className="font-semibold text-lg text-white mb-4">What is the best anime of the current season?</p>
                <div className="space-y-3">
                    <button className="w-full text-left p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">A. Galactic Odyssey</button>
                    <button className="w-full text-left p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">B. Tokyo Ghoul: Requiem</button>
                    <button className="w-full text-left p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">C. The Alchemist's Secret</button>
                    <button className="w-full text-left p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">D. Isekai Slice of Life</button>
                </div>
            </div>
        </div>

        <div className="mt-20">
            <h2 className="text-3xl font-bold text-white mb-8 border-b-2 border-red-500 pb-2 inline-block">Japanese Lessons</h2>
            <p className="text-center text-gray-400 max-w-2xl mx-auto mb-8">
                Learn key Japanese phrases from your favorite shows! Click any lesson to start learning vocabulary and grammar.
            </p>
        </div>
    </div>
);

export default InfoSections;
