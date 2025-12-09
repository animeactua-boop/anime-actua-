'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TranslatorPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/translator/en-ja');
    }, [router]);

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
            <p>Redirecting to translator...</p>
        </div>
    );
}
