import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL('https://www.animeactua.com'),
    title: {
        default: "Anime Actua",
        template: "%s | Anime Actua"
    },
    description: "Your daily source for anime news, Japanese lessons, and tools. Free English to Japanese translator with Kanji details, Hiragana & Katakana charts, and more.",
    keywords: ["English to Japanese Translator", "Translate with Kanji details", "Learn Kanji", "Anime News", "Japanese Lessons", "Hiragana Chart", "Katakana Chart"],
    openGraph: {
        title: "Anime Actua",
        description: "Your daily source for anime news, Japanese lessons, and tools.",
        url: 'https://www.animeactua.com',
        siteName: 'Anime Actua',
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: "Anime Actua",
        description: "Your daily source for anime news, Japanese lessons, and tools.",
        creator: '@animeactua', // Placeholder, can be updated if user has a handle
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'PRl9A49Nv9H6og7D8SVsS9Hip4fYpZuPyLFwhByWwQo',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className} suppressHydrationWarning>
                <div className="flex min-h-screen bg-slate-900 text-gray-200 font-sans">
                    <Suspense fallback={<div className="hidden md:block w-56 bg-slate-950 h-screen sticky top-0" />}>
                        <Sidebar />
                    </Suspense>
                    <div className="flex-1 flex flex-col min-w-0">
                        <Header />
                        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
                            {children}
                        </main>
                        <Footer />
                    </div>
                </div>
                <Script src="https://www.googletagmanager.com/gtag/js?id=G-WBP7HFE400" strategy="afterInteractive" />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());

                        gtag('config', 'G-WBP7HFE400');
                    `}
                </Script>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@graph": [
                                {
                                    "@type": "Organization",
                                    "@id": "https://www.animeactua.com/#organization",
                                    "name": "Anime Actua",
                                    "url": "https://www.animeactua.com",
                                    "logo": {
                                        "@type": "ImageObject",
                                        "url": "https://www.animeactua.com/icon.png",
                                        "width": 512,
                                        "height": 512
                                    },
                                    "sameAs": [
                                        "https://twitter.com/animeactua"
                                    ]
                                },
                                {
                                    "@type": "WebSite",
                                    "@id": "https://www.animeactua.com/#website",
                                    "url": "https://www.animeactua.com",
                                    "name": "Anime Actua",
                                    "description": "Your daily source for anime news, Japanese lessons, and tools.",
                                    "publisher": {
                                        "@id": "https://www.animeactua.com/#organization"
                                    },
                                    "potentialAction": {
                                        "@type": "SearchAction",
                                        "target": {
                                            "@type": "EntryPoint",
                                            "urlTemplate": "https://www.animeactua.com/search?q={search_term_string}"
                                        },
                                        "query-input": "required name=search_term_string"
                                    }
                                }
                            ]
                        })
                    }}
                />
                <Script
                    async
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8209081290130316"
                    crossOrigin="anonymous"
                    strategy="afterInteractive"
                />
            </body>
        </html>
    );
}
