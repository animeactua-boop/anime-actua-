import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Japan Guides & Ebooks | Anime Actua",
    description: "Comprehensive guides for living, studying, and working in Japan.",
};

interface Guide {
    id: string;
    title: string;
    description: string;
    image: string;
    link: string;
    badge: string;
    badgeColor: string;
    updated?: string;
}

const GUIDES: Guide[] = [
    {
        id: 'moving-to-japan',
        title: "The Ultimate Guide to Moving & Studying in Japan",
        description: "Everything you need to know about visas, language schools, finding housing, and surviving your first month in Tokyo. A complete roadmap for your journey.",
        image: "/images/guides/moving-to-japan.png",
        link: "/guides/moving-to-japan",
        badge: "Ultimate Guide",
        badgeColor: "bg-red-600",
        updated: "Nov 2025"
    },
    {
        id: 'visa-services',
        title: "Visa Services & Legal Help",
        description: "Confused by immigration paperwork? Learn when to hire a Gyoseishoshi (Immigration Lawyer) and how to navigate the system.",
        image: "/images/guides/visa-services.png",
        link: "/guides/visa-services",
        badge: "Legal Guide",
        badgeColor: "bg-blue-600",
        updated: "New Release"
    },
    {
        id: 'learning-japanese',
        title: "Learning Japanese: A Beginner's Roadmap",
        description: "From Hiragana to N1. Best textbooks, apps, and immersion strategies to master the language efficiently.",
        image: "/images/guides/learning-japanese.png",
        link: "/guides/learning-japanese",
        badge: "Language",
        badgeColor: "bg-green-600",
        updated: "Updated"
    },
    {
        id: 'tokyo-travel',
        title: "Tokyo Travel Guide: Beyond the Tourist Spots",
        description: "Discover hidden gems, best ramen shops, and cultural experiences in Japan's bustling capital.",
        image: "/images/guides/tokyo-travel.png",
        link: "/guides/tokyo-travel",
        badge: "Travel",
        badgeColor: "bg-purple-600",
        updated: "2025 Edition"
    },
    {
        id: 'japanese-etiquette',
        title: "Japanese Etiquette: Do's and Don'ts",
        description: "Avoid cultural faux pas. Learn about bowing, chopstick manners, and train etiquette to travel with respect.",
        image: "/images/guides/japanese-etiquette.png",
        link: "/guides/japanese-etiquette",
        badge: "Culture",
        badgeColor: "bg-pink-600",
        updated: "Essential"
    },
    {
        id: 'working-in-japan',
        title: "Working in Japan: Career Guide",
        description: "Job hunting tips, work culture insights, and how to find English-speaking jobs in tech and teaching.",
        image: "/images/guides/working-in-japan.png",
        link: "/guides/working-in-japan",
        badge: "Career",
        badgeColor: "bg-emerald-600",
        updated: "New"
    },
    {
        id: 'jr-pass-guide',
        title: "JR Pass & Transport: The Ultimate Train Guide",
        description: "Is the JR Pass still worth it? A complete breakdown of Shinkansen tickets, Suica cards, and how to travel Japan by rail.",
        image: "https://placehold.co/800x400/0f172a/38bdf8?text=JR+Pass+Guide",
        link: "/guides/jr-pass-guide",
        badge: "Transport",
        badgeColor: "bg-sky-600",
        updated: "2025 Rules"
    },
    {
        id: 'best-time-to-visit',
        title: "Best Time to Visit Japan: Season by Season",
        description: "Cherry blossoms in spring, festivals in summer, or powder snow in winter? We analyze the weather, crowds, and costs for every month.",
        image: "https://placehold.co/800x400/be185d/fbcfe8?text=Best+Time+to+Visit",
        link: "/guides/best-time-to-visit",
        badge: "Planning",
        badgeColor: "bg-pink-500",
        updated: "Weather Data"
    },
    {
        id: 'anime-pilgrimage',
        title: "Anime Pilgrimage: Real Life Locations",
        description: "Visit the stairs from 'Your Name', the streets of Akihabara, and the Ghibli Museum. The ultimate guide for otaku travelers.",
        image: "https://placehold.co/800x400/4c1d95/c4b5fd?text=Anime+Pilgrimage",
        link: "/guides/anime-pilgrimage",
        badge: "Otaku Guide",
        badgeColor: "bg-violet-600",
        updated: "Map Included"
    },
    {
        id: 'budget-travel',
        title: "Budget Japan: How to Travel on $50/Day",
        description: "Japan doesn't have to be expensive. Discover capsule hotels, konbini hacks, night buses, and free attractions to save money.",
        image: "https://placehold.co/800x400/14532d/86efac?text=Budget+Travel",
        link: "/guides/budget-travel",
        badge: "Budget",
        badgeColor: "bg-green-500",
        updated: "Money Saving"
    },
    {
        id: 'food-guide',
        title: "Must-Eat Japan: Sushi, Ramen & Wagyu",
        description: "Your ultimate culinary roadmap. Top 10 dishes you must try, table manners, and how to book high-end restaurants.",
        image: "https://placehold.co/800x400/991b1b/fca5a5?text=Food+Guide",
        link: "/guides/food-guide",
        badge: "Food",
        badgeColor: "bg-red-600",
        updated: "Top 10 List"
    },
    {
        id: 'nintendo-world',
        title: "Super Nintendo World & USJ Guide",
        description: "How to get into Super Nintendo World without a wait. Express Passes, timed entry tickets, and the best rides at Universal Studios Japan.",
        image: "https://placehold.co/800x400/b91c1c/fcd34d?text=Nintendo+World",
        link: "/guides/nintendo-world",
        badge: "Attractions",
        badgeColor: "bg-red-500",
        updated: "Express Pass Tips"
    },
    {
        id: 'sim-vs-wifi',
        title: "Japan Connectivity: SIM vs Pocket WiFi",
        description: "Don't get stuck offline. We compare eSims (Ubigi, Airalo), physical SIM cards, and Pocket WiFi rentals to find the best option for you.",
        image: "https://placehold.co/800x400/1e3a8a/60a5fa?text=SIM+vs+WiFi",
        link: "/guides/sim-vs-wifi",
        badge: "Utility",
        badgeColor: "bg-blue-800",
        updated: "eSIM Reviews"
    },
    {
        id: 'shopping-guide',
        title: "Shopping in Japan: Souvenirs & Skincare",
        description: "From Don Quijote to high-end skincare. What to buy, where to find it, and how to get your tax refund.",
        image: "https://placehold.co/800x400/831843/f9a8d4?text=Shopping+Guide",
        link: "/guides/shopping-guide",
        badge: "Shopping",
        badgeColor: "bg-pink-700",
        updated: "Tax Free Info"
    },
    {
        id: 'kyoto-osaka',
        title: "Kyoto vs Osaka: The Golden Route Guide",
        description: "Traditional temples vs neon nightlife. How to split your time between Japan's two most famous historical and modern cities.",
        image: "https://placehold.co/800x400/ea580c/fed7aa?text=Kyoto+vs+Osaka",
        link: "/guides/kyoto-osaka",
        badge: "Travel",
        badgeColor: "bg-orange-600",
        updated: "3 Day Itinerary"
    },
    {
        id: 'ghibli-guide',
        title: "Ghibli Park & Museum: How to Get Tickets",
        description: "The hardest tickets in Japan. A complete guide to Ghibli Park (Nagoya) and the Ghibli Museum (Tokyo).",
        image: "https://placehold.co/800x400/3f6212/bef264?text=Ghibli+Guide",
        link: "/guides/ghibli-guide",
        badge: "Anime",
        badgeColor: "bg-lime-700",
        updated: "Ticket Strategy"
    },
    {
        id: 'teamlab-guide',
        title: "TeamLab Guide: Planets vs Borderless",
        description: "Which digital art museum should you visit? We compare the water-filled Planets and the boundless Borderless.",
        image: "https://placehold.co/800x400/4c1d95/a78bfa?text=TeamLab+Guide",
        link: "/guides/teamlab-guide",
        badge: "Attractions",
        badgeColor: "bg-violet-700",
        updated: "Photo Spots"
    },
    {
        id: 'onsen-guide',
        title: "Onsen & Ryokan: Etiquette & Tattoos",
        description: "Experience traditional Japanese hospitality. How to bathe correctly, tattoo-friendly onsens, and booking a Ryokan.",
        image: "https://placehold.co/800x400/0e7490/67e8f9?text=Onsen+Guide",
        link: "/guides/onsen-guide",
        badge: "Culture",
        badgeColor: "bg-cyan-700",
        updated: "Tattoo Friendly"
    }
];

export default function GuidesPage() {
    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl mb-4">
                    Japan <span className="text-red-500">Guides</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    In-depth resources to help you navigate your journey to Japan.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {GUIDES.map((guide) => (
                    <div key={guide.id} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-red-500 transition-all shadow-2xl group">
                        <div className="relative h-64 overflow-hidden">
                            <Image
                                src={guide.image}
                                alt={guide.title}
                                fill
                                className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className={`absolute top-4 right-4 ${guide.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full uppercase`}>
                                {guide.badge}
                            </div>
                        </div>
                        <div className="p-8">
                            <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                                {guide.title}
                            </h2>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {guide.description}
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">{guide.updated}</span>
                                <Link
                                    href={guide.link}
                                    className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                                >
                                    Read Guide
                                    <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
