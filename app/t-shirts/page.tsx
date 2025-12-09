import { Metadata } from 'next';
import TShirtList from './TShirtList';

export const metadata: Metadata = {
    title: 'Anime T-Shirts & Apparel | Anime Actua',
    description: 'Shop the coolest anime t-shirts, hoodies, and apparel. High-quality prints featuring your favorite characters from One Piece, Naruto, Demon Slayer, and more.',
    keywords: ['anime t-shirts', 'anime clothing', 'otaku apparel', 'manga shirts', 'cosplay shirts', 'anime merch'],
};

export default function TShirtsPage() {
    return <TShirtList />;
}
