'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdSense from './AdSense';

import { navLinks } from '@/config/navigation';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);

    return (
        <>
            <div className="hidden md:flex justify-center py-4 bg-slate-900">
                <AdSense
                    client="ca-pub-8209081290130316"
                    slot="1376752077"
                    style={{ display: 'inline-block', width: '728px', height: '90px' }}
                />
            </div>
            <div className="md:hidden flex justify-center py-2 bg-slate-900">
                <AdSense
                    client="ca-pub-8209081290130316"
                    slot="4569891627"
                    style={{ display: 'inline-block', width: '320px', height: '100px' }}
                />
            </div>
            <header className="bg-slate-950/70 backdrop-blur-sm sticky top-0 z-30 md:hidden">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <Link href="/" className="flex-shrink-0 text-white font-bold text-lg md:text-xl hover:opacity-80 transition-opacity">
                                Anime<span className="text-red-500">Actua</span>
                            </Link>
                        </div>
                        <div className="flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="relative z-50 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
                                aria-controls="mobile-menu"
                                aria-expanded={isMenuOpen}
                            >
                                <span className="sr-only">Open main menu</span>
                                {isMenuOpen ? (
                                    <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                ) : (
                                    <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            <div
                className={`fixed inset-0 bg-slate-900/95 backdrop-blur-sm z-50 transform transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-full space-y-6 overflow-y-auto py-8 relative">
                    <button
                        onClick={() => setIsMenuOpen(false)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white p-2"
                        aria-label="Close menu"
                    >
                        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    {navLinks.map(link => {
                        if (link.children) {
                            const isOpen = openSubmenu === link.name;
                            return (
                                <div key={link.name} className="flex flex-col items-center space-y-4 w-full">
                                    <button
                                        onClick={() => setOpenSubmenu(isOpen ? null : link.name)}
                                        className="text-gray-300 hover:text-white text-2xl font-medium flex items-center gap-2"
                                    >
                                        {link.name}
                                        <svg
                                            className={`w-5 h-5 transition-transform ${isOpen ? 'transform rotate-180' : ''}`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    {isOpen && (
                                        <div className="flex flex-col items-center space-y-4 bg-slate-800/50 w-full py-4">
                                            {link.children.map(child => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="text-gray-400 hover:text-white text-lg font-medium text-center px-4"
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
                                onClick={() => setIsMenuOpen(false)}
                                className="text-gray-300 hover:text-white text-2xl font-medium"
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </>
    );
};

export default Header;
