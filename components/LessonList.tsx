import React from 'react';
import Image from 'next/image';
import { LESSONS, Lesson } from '../data/lessons';

interface LessonListProps {
    onSelectLesson: (lesson: Lesson) => void;
}

const LessonList: React.FC<LessonListProps> = ({ onSelectLesson }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {LESSONS.map((lesson) => (
            <div
                key={lesson.id}
                onClick={() => onSelectLesson(lesson)}
                className="bg-slate-800/50 rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:bg-slate-700/80 hover:scale-105 hover:shadow-red-500/20 group overflow-hidden"
            >
                <div className="relative w-full h-40">
                    <Image
                        src={lesson.imageSrc || 'https://placehold.co/600x400/0f172a/e2e8f0?text=Lesson'}
                        alt={lesson.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                <div className="p-6">
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-slate-700 group-hover:bg-red-600 rounded-lg text-white text-xl font-bold transition-colors">
                            #{lesson.id}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-200">{lesson.title}</h3>
                            <p className="mt-2 text-red-400 text-lg">{lesson.japanese}</p>
                            <p className="mt-1 text-sm text-gray-400">{lesson.romaji || lesson.translation}</p>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export default LessonList;
