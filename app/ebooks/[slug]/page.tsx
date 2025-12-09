import { ebooks } from '@/data/ebooks';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import AdSense from '@/components/AdSense';
import Recommendations from '@/components/Recommendations';

interface Props {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return ebooks
        .filter(e => e.slug && e.slug !== 'index')
        .map((ebook) => ({
            slug: ebook.slug,
        }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const ebook = ebooks.find((e) => e.slug === slug);

    if (!ebook) {
        return {
            title: 'Ebook Not Found',
        };
    }

    return {
        title: `${ebook.title} | Anime Actua`,
        description: ebook.description,
        keywords: ebook.keywords,
        openGraph: {
            title: ebook.title,
            description: ebook.description,
            images: [ebook.coverUrl],
        },
    };
}

export default async function EbookPage({ params }: Props) {
    const { slug } = await params;
    const ebook = ebooks.find((e) => e.slug === slug);

    if (!ebook) {
        notFound();
    }

    // Get related/random ebooks (excluding current)
    // We use a simple random sort here. For a static site, this will be determined at build time.
    // For dynamic rendering, it changes on refresh.
    const otherEbooks = ebooks.filter(e => e.id !== ebook.id);
    const randomEbooks = otherEbooks.sort(() => 0.5 - Math.random()).slice(0, 3);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: ebook.title,
        image: ebook.coverUrl,
        description: ebook.description,
        brand: {
            '@type': 'Brand',
            name: 'Anime Actua'
        },
        offers: {
            '@type': 'Offer',
            url: ebook.affiliateLink,
            priceCurrency: 'USD',
            price: ebook.price.replace('$', ''),
            availability: 'https://schema.org/InStock'
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: ebook.rating,
            reviewCount: ebook.reviews
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Link href="/ebooks" className="text-blue-500 hover:underline mb-4 inline-block">
                &larr; Back to Ebooks
            </Link>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                    <div className="md:flex-shrink-0 md:w-1/3 relative h-96 md:h-full md:min-h-[500px]">
                        <Image
                            src={ebook.coverUrl}
                            alt={ebook.title}
                            fill
                            className="object-contain p-4"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                    <div className="p-8 md:w-2/3">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                            {ebook.category}
                        </div>
                        <h1 className="block mt-1 text-3xl leading-tight font-bold text-black">
                            {ebook.title}
                        </h1>
                        <p className="mt-2 text-gray-500 text-xl">
                            {ebook.description}
                        </p>
                        <div className="mt-4 flex items-center">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.round(ebook.rating || 0)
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
                                {ebook.rating} ({ebook.reviews} reviews)
                            </span>
                        </div>
                        <div className="mt-6">
                            <span className="text-2xl font-bold text-gray-900">{ebook.price}</span>
                        </div>
                        <div className="mt-6">
                            <Link
                                href={ebook.affiliateLink}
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
                                {ebook.keywords.map((keyword) => (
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

            <div className="my-12">
                <AdSense
                    client="ca-pub-8209081290130316"
                    slot="6674582341"
                    style={{ display: 'block', textAlign: 'center' }}
                    layout="in-article"
                    format="fluid"
                />
            </div>

            {/* Check this out Section */}
            <Recommendations currentSlug={slug} />
        </div>
    );
}
