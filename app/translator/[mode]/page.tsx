import React from 'react';
import { Metadata } from 'next';
import TranslatorClient from '@/components/TranslatorClient';
import { notFound } from 'next/navigation';

interface Props {
    params: Promise<{
        mode: string;
    }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { mode } = await params;

    if (mode === 'en-ja') {
        return {
            title: 'English to Japanese Translator | Anime Actua',
            description: 'Free English to Japanese translator with Kanji breakdown, Romaji readings, and grammar explanations. Perfect for anime fans and Japanese learners.',
            keywords: ['English to Japanese', 'Japanese Translator', 'Anime Translator', 'Kanji Converter', 'Romaji'],
        };
    } else if (mode === 'ja-en') {
        return {
            title: 'Japanese to English Translator | Anime Actua',
            description: 'Translate Japanese to English instantly. Get accurate meanings, readings, and grammar notes for anime quotes, manga text, and more.',
            keywords: ['Japanese to English', 'Translate Japanese', 'Anime Translator', 'Furigana Generator', 'Romaji'],
        };
    }

    return {
        title: 'Translator | Anime Actua',
    };
}

export default async function TranslatorModePage({ params }: Props) {
    const { mode } = await params;

    if (mode !== 'en-ja' && mode !== 'ja-en') {
        notFound();
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: mode === 'en-ja' ? 'English to Japanese Translator' : 'Japanese to English Translator',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD'
        },
        description: mode === 'en-ja'
            ? 'Free English to Japanese translator with Kanji breakdown and grammar explanations.'
            : 'Free Japanese to English translator with Romaji and detailed analysis.'
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <TranslatorClient initialMode={mode as 'en-ja' | 'ja-en'} />
        </>
    );
}

export function generateStaticParams() {
    return [
        { mode: 'en-ja' },
        { mode: 'ja-en' },
    ];
}
