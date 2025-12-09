import { tshirts } from '@/data/tshirts';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return tshirts
        .filter(t => t.slug && t.slug !== 'index')
        .map((tshirt) => ({
            slug: tshirt.slug,
        }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const tshirt = tshirts.find((t) => t.slug === slug);

    if (!tshirt) {
        return {
            title: 'T-Shirt Not Found',
        };
    }

    return {
        title: `${tshirt.title} | Anime Actua`,
        description: tshirt.description,
        keywords: tshirt.keywords,
        openGraph: {
            title: tshirt.title,
            description: tshirt.description,
            images: [tshirt.coverUrl],
        },
    };
}

export default async function TShirtPage({ params }: Props) {
    const { slug } = await params;
    const tshirt = tshirts.find((t) => t.slug === slug);

    if (!tshirt) {
        notFound();
    }

    // Get related/random tshirts (excluding current)
    const otherTShirts = tshirts.filter(t => t.id !== tshirt.id);
    const randomTShirts = otherTShirts.sort(() => 0.5 - Math.random()).slice(0, 3);

    return (
        <div className="container mx-auto px-4 py-8">
            <Link href="/t-shirts" className="text-blue-500 hover:underline mb-4 inline-block">
                &larr; Back to T-Shirts
            </Link>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                    <div className="md:flex-shrink-0 md:w-1/3 relative h-96 md:h-full md:min-h-[500px]">
                        <Image
                            src={tshirt.coverUrl}
                            alt={tshirt.title}
                            fill
                            className="object-contain p-4"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                    <div className="p-8 md:w-2/3">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                            {tshirt.category}
                        </div>
                        <h1 className="block mt-1 text-3xl leading-tight font-bold text-black">
                            {tshirt.title}
                        </h1>
                        <p className="mt-2 text-gray-500 text-xl">
                            {tshirt.description}
                        </p>
                        <div className="mt-4 flex items-center">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.round(tshirt.rating || 0)
                                            ? 'fill-current'
                                            : 'text-gray-300'
                                            }`}
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="ml-2 text-gray-600">
                                {tshirt.rating} ({tshirt.reviews} reviews)
                            </span>
                        </div>
                        <div className="mt-6">
                            <span className="text-2xl font-bold text-gray-900">{tshirt.price}</span>
                        </div>
                        <div className="mt-6">
                            <Link
                                href={tshirt.affiliateLink}
                                target="_blank"
                                rel="sponsored nofollow"
                                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                            >
                                Buy on Amazon
                            </Link>
                            <p className="text-xs text-gray-500 mt-2 italic">
                                *As an Amazon Associate we earn from qualifying purchases.
                            </p>
                        </div>
                        <div className="mt-8">
                            <h3 className="text-lg font-semibold text-gray-900">Keywords</h3>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {tshirt.keywords.map((keyword) => (
                                    <span
                                        key={keyword}
                                        className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700"
                                    >
                                        #{keyword}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Check this out Section */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-6">Check this out</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {randomTShirts.map((relatedTShirt) => (
                        <Link
                            key={relatedTShirt.id}
                            href={`/t-shirts/${relatedTShirt.slug}`}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 block group"
                        >
                            <div className="relative h-48">
                                <Image
                                    src={relatedTShirt.coverUrl}
                                    alt={relatedTShirt.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
                                    {relatedTShirt.title}
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">{relatedTShirt.category}</p>
                                <p className="text-indigo-600 font-bold mt-2">{relatedTShirt.price}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
