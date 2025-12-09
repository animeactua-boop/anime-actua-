import { products } from '@/data/products';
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
    return products
        .filter(p => p.slug && p.slug !== 'index')
        .map((product) => ({
            slug: product.slug,
        }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    return {
        title: `${product.title} | Anime Actua`,
        description: product.description,
        keywords: product.keywords,
        openGraph: {
            title: product.title,
            description: product.description,
            images: [product.coverUrl],
        },
    };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);

    if (!product) {
        notFound();
    }

    // Get related/random products (excluding current)
    const otherProducts = products.filter(p => p.id !== product.id);
    const randomProducts = otherProducts.sort(() => 0.5 - Math.random()).slice(0, 3);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        image: product.coverUrl,
        description: product.description,
        brand: {
            '@type': 'Brand',
            name: 'Anime Actua'
        },
        offers: {
            '@type': 'Offer',
            url: product.affiliateLink,
            priceCurrency: 'USD',
            price: product.price.replace('$', ''),
            availability: 'https://schema.org/InStock',
            hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'US',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 30,
                returnMethod: 'https://schema.org/ReturnByMail',
                returnFees: 'https://schema.org/FreeReturn'
            },
            shippingDetails: {
                '@type': 'OfferShippingDetails',
                shippingRate: {
                    '@type': 'MonetaryAmount',
                    value: 0,
                    currency: 'USD'
                },
                deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: {
                        '@type': 'QuantitativeValue',
                        minValue: 0,
                        maxValue: 1,
                        unitCode: 'DAY'
                    },
                    transitTime: {
                        '@type': 'QuantitativeValue',
                        minValue: 1,
                        maxValue: 5,
                        unitCode: 'DAY'
                    }
                },
                shippingDestination: {
                    '@type': 'DefinedRegion',
                    addressCountry: 'US'
                }
            }
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviews
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Link href="/products" className="text-blue-500 hover:underline mb-4 inline-block">
                &larr; Back to Products
            </Link>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                    <div className="md:flex-shrink-0 md:w-1/3 relative h-96 md:h-full md:min-h-[500px]">
                        <Image
                            src={product.coverUrl}
                            alt={product.title}
                            fill
                            className="object-contain p-4"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                    <div className="p-8 md:w-2/3">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                            {product.category}
                        </div>
                        <h1 className="block mt-1 text-3xl leading-tight font-bold text-black">
                            {product.title}
                        </h1>
                        <p className="mt-2 text-gray-500 text-xl">
                            {product.description}
                        </p>
                        <div className="mt-4 flex items-center">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.round(product.rating || 0)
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
                                {product.rating} ({product.reviews} reviews)
                            </span>
                        </div>
                        <div className="mt-6">
                            <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                        </div>
                        <div className="mt-6">
                            <Link
                                href={product.affiliateLink}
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
                                {product.keywords.map((keyword) => (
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
