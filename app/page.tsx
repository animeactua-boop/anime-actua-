import React from 'react';
import { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';

export const metadata: Metadata = {
    title: 'English to Japanese | Anime Actua',
    description: 'Master Japanese through your favorite anime. Free lessons, vocabulary lists, and grammar guides based on popular shows like One Piece, Naruto, and more.',
    alternates: {
        canonical: 'https://www.animeactua.com',
    },
};

export default function Home() {
    return <HomeClient />;
}
