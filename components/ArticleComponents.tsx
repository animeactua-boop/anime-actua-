'use client';

import React from 'react';

interface TOCProps {
    content: string;
}

export const TableOfContents: React.FC<TOCProps> = ({ content }) => {
    const headings = content.match(/^##\s+(.+)$/gm)?.map(h => h.replace(/^##\s+/, '')) || [];

    if (headings.length === 0) return null;

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            // Update URL without hash
            window.history.pushState(null, '', window.location.pathname);
        }
    };

    return (
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 mb-8">
            <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">Table of Contents</h3>
            <ul className="space-y-2">
                {headings.map((heading, index) => {
                    const id = heading.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
                    return (
                        <li key={index}>
                            <a
                                href={`#${id}`}
                                onClick={(e) => handleScroll(e, id)}
                                className="text-gray-400 hover:text-red-400 transition-colors text-sm flex items-center cursor-pointer"
                            >
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
                                {heading}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export const ShareButtons: React.FC<{ title: string; slug: string }> = ({ title, slug }) => {
    const url = `https://animeactua.com/blog/${slug}`;
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    return (
        <div className="flex items-center space-x-4 my-8 pt-8 border-t border-slate-700">
            <span className="text-gray-400 font-medium text-sm uppercase tracking-wide">Share:</span>
            <a
                href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1DA1F2] hover:bg-[#1a91da] text-white p-2 rounded-full transition-colors flex items-center justify-center"
                aria-label="Share on Twitter"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
            </a>
            <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#4267B2] hover:bg-[#365899] text-white p-2 rounded-full transition-colors flex items-center justify-center"
                aria-label="Share on Facebook"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0077b5] hover:bg-[#006097] text-white p-2 rounded-full transition-colors flex items-center justify-center"
                aria-label="Share on LinkedIn"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" /></svg>
            </a>
        </div>
    );
};

export const AuthorSection: React.FC<{ author: string }> = ({ author }) => {
    return (
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex items-center space-x-4">
            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-2xl font-bold text-gray-400">
                {author.charAt(0)}
            </div>
            <div>
                <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">About the Author</div>
                <div className="text-xl font-bold text-white">{author}</div>
                <p className="text-sm text-gray-400 mt-1">Expert writer on Japanese culture and anime trends.</p>
            </div>
        </div>
    );
};

interface NavProps {
    prev?: { slug: string; title: string };
    next?: { slug: string; title: string };
    basePath?: string;
}

export const ArticleNavigation: React.FC<NavProps> = ({ prev, next, basePath = '/blog' }) => {
    return (
        <div className="grid md:grid-cols-2 gap-4 mt-12">
            {prev ? (
                <a href={`${basePath}/${prev.slug}`} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-red-500 transition-all group text-left">
                    <div className="text-sm text-gray-500 mb-2 group-hover:text-red-400">← Previous Article</div>
                    <div className="font-bold text-white line-clamp-2">{prev.title}</div>
                </a>
            ) : <div></div>}
            {next ? (
                <a href={`${basePath}/${next.slug}`} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-red-500 transition-all group text-right">
                    <div className="text-sm text-gray-500 mb-2 group-hover:text-red-400">Next Article →</div>
                    <div className="font-bold text-white line-clamp-2">{next.title}</div>
                </a>
            ) : <div></div>}
        </div>
    );
};
