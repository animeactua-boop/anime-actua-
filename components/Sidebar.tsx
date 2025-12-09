'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import AdSense from './AdSense';

import { navLinks } from '@/config/navigation';

interface SidebarProps {
    currentPath?: string;
}

const Sidebar: React.FC<SidebarProps> = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

    return (
        <aside className="hidden md:flex flex-col w-56 bg-slate-950 p-4 space-y-6 flex-shrink-0 h-screen sticky top-0 overflow-y-auto">
            <div className="flex items-center space-x-4 px-2 pt-2">
                <Link href="/" className="flex-shrink-0 text-white font-bold text-xl tracking-wider hover:opacity-80 transition-opacity">
                    Anime<span className="text-red-500">Actua</span>
                </Link>
            </div>
            <nav className="flex flex-col space-y-2 mt-4">
                {navLinks.map(link => {
                    if (link.children) {
                        const isOpen = openSubmenu === link.name;
                        return (
                            <div key={link.name} className="space-y-1">
                                <button
                                    onClick={() => setOpenSubmenu(isOpen ? null : link.name)}
                                    className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
                                >
                                    {link.name}
                                    <svg
                                        className={`w-4 h-4 transition-transform ${isOpen ? 'transform rotate-180' : ''}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {isOpen && (
                                    <div className="pl-4 space-y-1">
                                        {link.children.map(child => (
                                            <Link
                                                key={child.name}
                                                href={child.href}
                                                className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === child.href || (child.href.includes('?') && pathname === child.href.split('?')[0] && searchParams.toString().includes(child.href.split('?')[1])) ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white hover:bg-slate-800'}`}
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    }

                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${pathname === link.href ? 'bg-red-600 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="mt-auto pt-6">
                <AdSense
                    client="ca-pub-8209081290130316"
                    slot="3069176166"
                    style={{ display: 'block', width: '100%' }}
                    format="auto"
                    responsive={true}
                />
            </div>
        </aside >
    );
};

export default Sidebar;
