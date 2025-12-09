import React from 'react';
import Image from 'next/image';
import { Metadata } from 'next';
import { getAllArticles, getArticleBySlug } from '@/lib/articles';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { TableOfContents, ShareButtons, AuthorSection, ArticleNavigation } from '@/components/ArticleComponents';
import AdSense from '@/components/AdSense';
import Recommendations from '@/components/Recommendations';



interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const articles = getAllArticles();
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) {
        return {
            title: 'Article Not Found',
        };
    }

    return {
        title: article.title,
        description: article.excerpt,
        openGraph: {
            title: article.title,
            description: article.excerpt,
            type: 'article',
            publishedTime: article.date, // Assuming date is in a compatible format or needs parsing
            authors: [article.author],
            images: [
                {
                    url: article.imageUrl,
                    width: 1200,
                    height: 630,
                    alt: article.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: article.title,
            description: article.excerpt,
            images: [article.imageUrl],
        },
        alternates: {
            canonical: `/blog/${article.slug}`,
        },
    };
}

export default async function ArticlePage({ params }: Props) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);
    const allArticles = getAllArticles();
    const articleIndex = allArticles.findIndex((a) => a.slug === slug);

    if (!article) {
        notFound();
    }

    const prevArticle = articleIndex > 0 ? allArticles[articleIndex - 1] : undefined;
    const nextArticle = articleIndex < allArticles.length - 1 ? allArticles[articleIndex + 1] : undefined;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        image: article.imageUrl,
        datePublished: article.date, // Ensure date format is ISO 8601 if possible, or best effort
        author: {
            '@type': 'Person',
            name: article.author,
        },
        description: article.excerpt,
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Link href="/blog" className="inline-flex items-center text-red-400 hover:text-red-300 mb-8 transition-colors">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Blog
            </Link>

            <article className="bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                <div className="relative h-64 md:h-96 w-full overflow-hidden">
                    <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        priority
                        className="object-cover blur-sm scale-105 transform"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-8 w-full">
                        <div className="flex items-center space-x-4 mb-4">
                            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                {article.category}
                            </span>
                            <span className="text-gray-300 text-sm">{article.date}</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                            {article.title}
                        </h1>
                        <div className="flex items-center space-x-2 text-gray-400 text-sm">
                            <span>By {article.author}</span>
                        </div>
                    </div>
                </div>

                <div className="p-8 md:p-12">
                    <TableOfContents content={article.content} />

                    <div className="my-8">
                        <AdSense
                            client="ca-pub-8209081290130316"
                            slot="6674582341"
                            style={{ display: 'block', textAlign: 'center' }}
                            layout="in-article"
                            format="fluid"
                        />
                    </div>

                    <div className="prose prose-lg prose-invert max-w-none">
                        <p className="text-xl text-gray-300 leading-relaxed mb-8 font-medium border-l-4 border-red-500 pl-4">
                            {article.excerpt}
                        </p>
                        <ReactMarkdown
                            components={{
                                h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-white mt-8 mb-4" {...props} />,
                                h2: ({ node, children, ...props }) => {
                                    const extractText = (nodes: React.ReactNode): string => {
                                        if (typeof nodes === 'string') return nodes;
                                        if (Array.isArray(nodes)) return nodes.map((n: React.ReactNode) => extractText(n)).join('');
                                        if (React.isValidElement(nodes) && (nodes as React.ReactElement<{ children?: React.ReactNode }>).props.children) {
                                            return extractText((nodes as React.ReactElement<{ children?: React.ReactNode }>).props.children);
                                        }
                                        return '';
                                    };
                                    const text = extractText(children);
                                    const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
                                    return (
                                        <h2
                                            id={id}
                                            className="text-2xl font-bold text-white mt-8 mb-4 border-b border-slate-700 pb-2"
                                            suppressHydrationWarning
                                            {...props}
                                        >
                                            {children}
                                        </h2>
                                    );
                                },
                                h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-white mt-6 mb-3" {...props} />,
                                h4: ({ node, ...props }) => <h4 className="text-lg font-bold text-white mt-4 mb-2" {...props} />,
                                strong: ({ node, ...props }) => <strong className="font-bold text-red-400" {...props} />,
                                ul: ({ node, ...props }) => <ul className="list-disc list-inside space-y-2 mb-4 text-gray-300" {...props} />,
                                li: ({ node, ...props }) => <li className="text-gray-300" {...props} />,
                                p: ({ node, ...props }) => <p className="text-gray-300 leading-relaxed mb-6" {...props} />,
                            }}
                        >
                            {article.content}
                        </ReactMarkdown>
                    </div>

                    <ShareButtons title={article.title} slug={article.slug} />
                    <AuthorSection author={article.author} />
                    <ArticleNavigation
                        prev={prevArticle ? { slug: prevArticle.slug, title: prevArticle.title } : undefined}
                        next={nextArticle ? { slug: nextArticle.slug, title: nextArticle.title } : undefined}
                    />
                </div>
            </article>

            <Recommendations currentSlug={slug} />

        </div>
    );
}
