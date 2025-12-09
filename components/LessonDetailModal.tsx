import React, { useState, useRef, useEffect } from 'react';
import { CloseIcon, PlayIcon, PauseIcon, RewindIcon, FastForwardIcon } from './icons';
import { Lesson, TryItOutQuestion } from '../data/lessons';

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => {
    return (
        <div className="relative group flex justify-center">
            {children}
            <span className="hidden md:block absolute bottom-full mb-2 w-max px-3 py-1.5 bg-slate-950 text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                {text}
            </span>
        </div>
    );
};

const MultipleChoiceQuestion: React.FC<{ question: TryItOutQuestion; questionIndex: number }> = ({ question, questionIndex }) => {
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const isAnswered = selectedAnswer !== null;

    const handleOptionClick = (index: number) => {
        if (!isAnswered) {
            setSelectedAnswer(index);
        }
    };

    return (
        <div className="bg-slate-900/50 rounded-lg p-6 text-left mb-6">
            <p className="font-semibold text-gray-300 mb-2 flex items-start">
                <span className="bg-red-600 text-white rounded-full w-6 h-6 inline-flex items-center justify-center mr-3 mt-1 flex-shrink-0">{questionIndex + 1}</span>
                <span>{question.prompt}</span>
            </p>
            <div className="border border-slate-700 rounded-lg p-4 my-4 text-center">
                <p className="text-lg text-white font-medium">{question.details}</p>
            </div>
            <div className="space-y-3 mt-4">
                {question.options.map((option, index) => {
                    let buttonClass = "w-full text-left p-4 rounded-lg transition-colors duration-200 text-sm md:text-base ";
                    if (isAnswered) {
                        buttonClass += "cursor-not-allowed ";
                        if (index === question.correctAnswerIndex) {
                            buttonClass += "bg-green-500/30 text-green-300 border border-green-500";
                        } else if (index === selectedAnswer) {
                            buttonClass += "bg-red-500/30 text-red-300 border border-red-500";
                        } else {
                            buttonClass += "bg-slate-700/50 text-gray-500 border border-transparent";
                        }
                    } else {
                        buttonClass += "bg-slate-700 hover:bg-slate-600 border border-transparent cursor-pointer";
                    }

                    return (
                        <button key={index} onClick={() => handleOptionClick(index)} disabled={isAnswered} className={buttonClass}>
                            <span className="font-mono mr-4 bg-slate-800 rounded px-2 py-1">{index + 1}</span>
                            {option}
                        </button>
                    );
                })}
            </div>
            {isAnswered && (
                <button
                    onClick={() => setSelectedAnswer(null)}
                    className="mt-4 text-sm text-red-400 hover:text-red-300 transition-colors"
                >
                    Try again
                </button>
            )}
        </div>
    );
};

const TryItOutSection: React.FC<{ questions: TryItOutQuestion[] }> = ({ questions }) => (
    <div>
        {questions.map((q, index) => (
            <MultipleChoiceQuestion key={index} question={q} questionIndex={index} />
        ))}
    </div>
);

interface LessonDetailModalProps {
    lesson: Lesson;
    onClose: () => void;
}

const LessonDetailModal: React.FC<LessonDetailModalProps> = ({ lesson, onClose }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [useTTS, setUseTTS] = useState(false);
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

    // Load voices
    useEffect(() => {
        const loadVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            setVoices(availableVoices);
        };
        loadVoices();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }
    }, []);

    useEffect(() => {
        // Reset states when lesson changes
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setUseTTS(false);
        window.speechSynthesis.cancel();

        const audio = new Audio(lesson.audioSrc);
        audioRef.current = audio;

        const setAudioData = () => {
            setDuration(audio.duration);
            setCurrentTime(audio.currentTime);
            setUseTTS(false); // Audio loaded successfully
        };

        const setAudioTime = () => setCurrentTime(audio.currentTime);
        const handlePlaybackEnd = () => setIsPlaying(false);

        const handleError = (e: Event | string) => {
            console.warn("Audio file missing or error, falling back to TTS", e);
            setUseTTS(true);
            setDuration(0); // TTS doesn't support duration easily
        };

        audio.addEventListener('loadedmetadata', setAudioData);
        audio.addEventListener('timeupdate', setAudioTime);
        audio.addEventListener('ended', handlePlaybackEnd);
        audio.addEventListener('error', handleError);

        // Try to play, if it fails immediately (e.g. 404), handle error
        audio.play().then(() => setIsPlaying(true)).catch(error => {
            if (error.name !== 'AbortError') {
                console.warn("Audio play failed, switching to TTS:", error);
                setUseTTS(true);
            }
        });

        return () => {
            audio.pause();
            audio.removeEventListener('loadedmetadata', setAudioData);
            audio.removeEventListener('timeupdate', setAudioTime);
            audio.removeEventListener('ended', handlePlaybackEnd);
            audio.removeEventListener('error', handleError);
            audioRef.current = null;
            window.speechSynthesis.cancel();
        };
    }, [lesson.audioSrc]);

    const speakTTS = () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(lesson.japanese);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.9;

        // Voice selection logic
        const japaneseVoice = voices.find(voice =>
            voice.name.includes('Google') && voice.lang.includes('ja')
        ) || voices.find(voice =>
            voice.lang.includes('ja') || voice.lang.includes('JP')
        );

        if (japaneseVoice) utterance.voice = japaneseVoice;

        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);

        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
    };

    const togglePlayPause = () => {
        if (useTTS) {
            if (isPlaying) {
                window.speechSynthesis.cancel();
                setIsPlaying(false);
            } else {
                speakTTS();
            }
        } else if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleRewind = () => {
        if (!useTTS && audioRef.current) {
            audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
        } else if (useTTS) {
            // Restart TTS
            speakTTS();
        }
    };

    const handleFastForward = () => {
        if (!useTTS && audioRef.current) {
            audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 5);
        }
    };

    const handleSeek = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!useTTS && audioRef.current) {
            const progressBar = event.currentTarget;
            const clickPosition = event.clientX - progressBar.getBoundingClientRect().left;
            const newTime = (clickPosition / progressBar.offsetWidth) * duration;
            audioRef.current.currentTime = newTime;
        }
    };

    const formatTime = (time: number) => {
        if (isNaN(time) || time === 0) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };


    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg relative border border-slate-700 transform transition-all duration-300 scale-95 animate-fade-in-up">
                <div className="p-8 max-h-[90vh] overflow-y-auto">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        aria-label="Close"
                    >
                        <CloseIcon />
                    </button>
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center bg-red-600 rounded-lg text-white text-2xl font-bold">
                            #{lesson.id}
                        </div>
                        <h2 className="text-2xl font-bold text-white">{lesson.title}</h2>
                    </div>

                    <div className="space-y-4 my-8 text-center">
                        <p className="text-4xl text-red-400 font-serif">{lesson.japanese}</p>
                        <p className="text-lg text-gray-300 font-sans tracking-wide">{lesson.romaji}</p>
                        <p className="text-lg text-gray-300">"{lesson.translation}"</p>
                    </div>

                    {lesson.keyPhraseExplanation && (
                        <div className="my-8 bg-slate-900/50 rounded-lg p-4 text-left">
                            <p className="text-sm text-gray-300">{lesson.keyPhraseExplanation.summary}</p>
                            <p className="text-sm text-gray-400 mt-2 italic">{lesson.keyPhraseExplanation.grammarPoint}</p>
                        </div>
                    )}

                    <div className="mt-8 bg-slate-900/50 rounded-lg p-4">
                        <div className="flex items-center justify-center space-x-6">
                            <Tooltip text="Rewind 5s">
                                <button onClick={handleRewind} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-gray-400 hover:text-white transition-colors" aria-label="Rewind 5 seconds"><RewindIcon /></button>
                            </Tooltip>
                            <Tooltip text={isPlaying ? 'Pause' : 'Play'}>
                                <button onClick={togglePlayPause} className="w-14 h-14 flex items-center justify-center rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/20 transition-all hover:scale-105" aria-label={isPlaying ? 'Pause' : 'Play'}>
                                    {isPlaying ? <PauseIcon /> : <PlayIcon />}
                                </button>
                            </Tooltip>
                            <Tooltip text="Forward 5s">
                                <button onClick={handleFastForward} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-gray-400 hover:text-white transition-colors" aria-label="Fast Forward 5 seconds"><FastForwardIcon /></button>
                            </Tooltip>
                        </div>
                        <div className="mt-6 flex items-center space-x-3">
                            <span className="text-xs text-gray-400 font-mono w-10 text-right">{formatTime(currentTime)}</span>
                            <div className="flex-1 h-6 flex items-center cursor-pointer group" onClick={handleSeek}>
                                <div className="w-full bg-slate-700 rounded-full h-1.5 group-hover:h-2 transition-all relative">
                                    <div
                                        className="bg-red-500 h-1.5 group-hover:h-2 rounded-full absolute top-0 left-0"
                                        style={{ width: `${(currentTime / duration) * 100}%` }}
                                    >
                                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                </div>
                            </div>
                            <span className="text-xs text-gray-400 font-mono w-10">{formatTime(duration)}</span>
                        </div>
                    </div>

                    {lesson.skit && lesson.skit.length > 0 && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Skit</h3>
                            <div className="space-y-4">
                                {lesson.skit.map((line, index) => (
                                    <div key={index} className="bg-slate-900/50 rounded-lg p-4 text-left">
                                        <p className="font-bold text-white">{line.character}</p>
                                        <p className="text-lg text-red-400 mt-1">{line.japanese}</p>
                                        <p className="text-md text-gray-300">{line.romaji}</p>
                                        <p className="text-sm text-gray-400 mt-1">{line.translation}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {lesson.vocabulary && lesson.vocabulary.length > 0 && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Vocabulary</h3>
                            <div className="space-y-3">
                                {lesson.vocabulary.map((item, index) => (
                                    <div key={index} className="bg-slate-900/50 rounded-lg p-4 text-left">
                                        <p className="text-lg text-red-400 font-medium">{item.japanese}</p>
                                        <p className="text-md text-gray-300">{item.romaji}</p>
                                        <p className="text-sm text-gray-400 mt-1">{item.translation}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {lesson.useIt && lesson.useIt.length > 0 && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Use It!</h3>
                            <div className="space-y-4">
                                {lesson.useIt.map((line, index) => (
                                    <div key={index} className="bg-slate-900/50 rounded-lg p-4 text-left">
                                        <p className="font-bold text-white">{line.speaker}</p>
                                        <p className="text-lg text-red-400 mt-1">{line.japanese}</p>
                                        <p className="text-md text-gray-300">{line.romaji}</p>
                                        <p className="text-sm text-gray-400 mt-1">{line.translation}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {lesson.bonusPhrase && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Bonus Phrase</h3>
                            <div className="bg-slate-900/50 rounded-lg p-4 text-left">
                                <p className="text-lg text-red-400">{lesson.bonusPhrase.japanese}</p>
                                <p className="text-md text-gray-300">{lesson.bonusPhrase.romaji}</p>
                                <p className="text-sm text-gray-400 mt-1">{lesson.bonusPhrase.translation}</p>
                                <p className="text-sm text-gray-400 mt-4 italic">{lesson.bonusPhrase.explanation}</p>
                            </div>
                        </div>
                    )}

                    {lesson.kanji && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Kanji</h3>
                            <div className="bg-slate-900/50 rounded-lg p-4 text-center">
                                <p className="text-6xl text-red-400">{lesson.kanji.character}</p>
                                <p className="text-xl text-white mt-2">{lesson.kanji.reading}</p>
                                <p className="text-md text-gray-400">({lesson.kanji.meaning})</p>
                            </div>
                        </div>
                    )}

                    {lesson.cultureNote && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Culture</h3>
                            <div className="bg-slate-900/50 rounded-lg p-4 text-left">
                                <p className="font-bold text-white mb-2">{lesson.cultureNote.title}</p>
                                <p className="text-sm text-gray-400">{lesson.cultureNote.explanation}</p>
                            </div>
                        </div>
                    )}

                    {lesson.tryItOut && (
                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4 text-center">Try It Out!</h3>
                            <TryItOutSection questions={lesson.tryItOut} />
                        </div>
                    )}

                </div>
            </div>
            <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
        .max-h-\\[90vh\\]::-webkit-scrollbar {
          width: 8px;
        }
        .max-h-\\[90vh\\]::-webkit-scrollbar-track {
          background: #1e293b; /* slate-800 */
        }
        .max-h-\\[90vh\\]::-webkit-scrollbar-thumb {
          background: #475569; /* slate-600 */
          border-radius: 4px;
        }
        .max-h-\\[90vh\\]::-webkit-scrollbar-thumb:hover {
          background: #64748b; /* slate-500 */
        }
      `}</style>
        </div>
    );
};

export default LessonDetailModal;
