import React from 'react';

const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full text-center">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            {title}
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            This page is under construction. Check back later for more content!
        </p>
    </div>
);

export default PlaceholderPage;
