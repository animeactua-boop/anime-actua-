import { Metadata } from 'next';
import ProductList from './ProductList';

export const metadata: Metadata = {
    title: 'Best Anime Figures & Merchandise | Anime Actua',
    description: 'Shop the best anime figures, plushies, and merchandise. From One Piece to Demon Slayer, find the perfect addition to your collection.',
    keywords: ['anime figures', 'anime merch', 'anime plushies', 'buy anime figures', 'banpresto', 'funko pop anime'],
};

export default function ProductsPage() {
    return <ProductList />;
}
