'use client';

import React from 'react';

export default function PrintButton() {
    return (
        <button
            onClick={() => window.print()}
            className="bg-white text-red-900 hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-colors no-print"
        >
            Print / Save as PDF
        </button>
    );
}
