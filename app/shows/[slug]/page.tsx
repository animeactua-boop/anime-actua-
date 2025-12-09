import React from 'react';
import { shows } from '@/data/shows';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import Recommendations from '@/components/Recommendations';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const show = shows.find((s) => s.slug === slug);

    if (!show) {
        return {
            title: 'Show Not Found',
        };
    }

    return {
        title: `Watch ${show.title} - Learn Japanese with Anime | Anime Actua`,
        description: `Learn Japanese with ${show.title}. ${show.synopsis.substring(0, 150)}... Difficulty: ${show.difficulty}. Episodes: ${show.episodes}.`,
        keywords: [`${show.title} Japanese`, `Learn Japanese with ${show.title}`, `${show.title} vocabulary`, 'Anime Japanese learning', ...show.tags],
        openGraph: {
            title: `Learn Japanese with ${show.title}`,
            description: show.synopsis,
            images: [show.image],
        },
    };
}

export async function generateStaticParams() {
    return shows.map((show) => ({
        slug: show.slug,
    }));
}

export default async function ShowPage({ params }: Props) {
    const { slug } = await params;
    const show = shows.find((s) => s.slug === slug);

    if (!show) {
        notFound();
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'TVSeries',
        name: show.title,
        image: show.image,
        description: show.synopsis,
        numberOfEpisodes: show.episodes,
        genre: show.tags,
        inLanguage: 'ja',
        educationalUse: 'Language Learning',
        audience: {
            '@type': 'EducationalAudience',
            educationalRole: 'student',
            audienceType: show.difficulty
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* Hero Section */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src={show.image}
                        alt={show.title}
                        fill
                        className="object-cover opacity-40 blur-sm scale-110"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                </div>

                <div className="absolute inset-0 flex items-end pb-12">
                    <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 items-end">
                        <div className="w-48 md:w-64 shrink-0 rounded-xl overflow-hidden shadow-2xl border-4 border-slate-800 rotate-3 transform hover:rotate-0 transition-transform duration-500">
                            <Image
                                src={show.image}
                                alt={show.title}
                                width={300}
                                height={450}
                                className="w-full h-auto"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <div className="flex-grow mb-4">
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className={`px-3 py-1 rounded-full text-sm font-bold tracking-wide
                                    ${show.difficulty === 'Beginner' ? 'bg-green-600 text-white' :
                                        show.difficulty === 'Intermediate' ? 'bg-yellow-600 text-white' :
                                            'bg-red-600 text-white'}`}>
                                    {show.difficulty} Level
                                </span>
                                {show.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-600 text-slate-300 text-sm backdrop-blur-sm">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                                {show.title}
                            </h1>
                            <div className="flex flex-wrap gap-4 mt-6">
                                <a
                                    href={show.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-red-600/30 flex items-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                    Watch on MAL
                                </a>
                                {show.articleLink && (
                                    <Link
                                        href={show.articleLink}
                                        className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 rounded-full font-bold text-lg transition-all flex items-center gap-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                        Read Guide
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <span className="w-1 h-8 bg-red-500 rounded-full"></span>
                                Synopsis
                            </h2>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                {show.synopsis}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <span className="w-1 h-8 bg-red-500 rounded-full"></span>
                                Why Watch for Japanese Learning?
                            </h2>
                            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
                                <p className="text-lg text-slate-300 mb-4">
                                    {show.difficulty === 'Beginner' ?
                                        "This show is excellent for beginners. The language used is often simpler, slower, and relates to everyday situations, making it easier to pick up common vocabulary and sentence structures." :
                                        show.difficulty === 'Intermediate' ?
                                            "Perfect for intermediate learners. You'll encounter a mix of casual and polite speech, more complex grammar, and a wider range of vocabulary suitable for expanding your comprehension." :
                                            "A challenge for advanced learners. Expect fast-paced dialogue, complex themes, specialized vocabulary, or unique dialects that will test and refine your high-level listening skills."
                                    }
                                </p>
                                <ul className="space-y-3 mt-6">
                                    <li className="flex items-start gap-3">
                                        <svg className="w-6 h-6 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        <span className="text-slate-300">Great for listening practice</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className="w-6 h-6 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        <span className="text-slate-300">Learn {show.tags[0] ? show.tags[0].toLowerCase() : 'genre'} specific vocabulary</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className="w-6 h-6 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        <span className="text-slate-300">{show.episodes > 0 ? `${show.episodes} episodes of content` : 'Ongoing series with fresh content'}</span>
                                    </li>
                                </ul>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                            <h3 className="text-xl font-bold mb-4 text-white">Show Info</h3>
                            <div className="space-y-4">
                                <div>
                                    <span className="text-slate-400 text-sm block">Episodes</span>
                                    <span className="text-white font-medium">{show.episodes > 0 ? show.episodes : 'Ongoing'}</span>
                                </div>
                                <div>
                                    <span className="text-slate-400 text-sm block">Difficulty</span>
                                    <span className={`font-medium ${show.difficulty === 'Beginner' ? 'text-green-400' :
                                        show.difficulty === 'Intermediate' ? 'text-yellow-400' :
                                            'text-red-400'
                                        }`}>{show.difficulty}</span>
                                </div>
                                <div>
                                    <span className="text-slate-400 text-sm block">Genres</span>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {show.tags.map(tag => (
                                            <span key={tag} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-red-900/20 to-slate-800 rounded-2xl p-6 border border-red-900/30">
                            <h3 className="text-xl font-bold mb-2 text-white">Start Learning</h3>
                            <p className="text-slate-400 text-sm mb-4">
                                Ready to jump in? Check out our tools to help you learn while you watch.
                            </p>
                            <Link href="/translator" className="block w-full py-2 bg-slate-700 hover:bg-slate-600 text-center rounded-lg text-sm font-medium transition-colors mb-2">
                                AI Translator
                            </Link>
                            <Link href="/japanese-letters" className="block w-full py-2 bg-slate-700 hover:bg-slate-600 text-center rounded-lg text-sm font-medium transition-colors">
                                Kana Charts
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <Recommendations currentSlug={slug} />
        </div>
    );
}
