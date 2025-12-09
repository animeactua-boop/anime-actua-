'use client';

import React, { useEffect } from 'react';

interface AdSenseProps {
    client: string;
    slot: string;
    style?: React.CSSProperties;
    format?: 'auto' | 'fluid' | 'rectangle';
    layout?: string;
    responsive?: boolean;
    className?: string;
}

class AdSenseErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('AdSense component error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return null;
        }
        return this.props.children;
    }
}

function AdSenseContent({
    client,
    slot,
    style,
    format,
    layout,
    responsive = true,
    className,
}: AdSenseProps) {
    useEffect(() => {
        try {
            // @ts-ignore
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) {
            console.error('AdSense error:', err);
        }
    }, []);

    return (
        <div className={className}>
            <ins
                className="adsbygoogle"
                style={style || { display: 'block' }}
                data-ad-client={client}
                data-ad-slot={slot}
                data-ad-format={format}
                data-ad-layout={layout}
                data-full-width-responsive={responsive}
            />
        </div>
    );
}

export default function AdSense(props: AdSenseProps) {
    return (
        <AdSenseErrorBoundary>
            <AdSenseContent {...props} />
        </AdSenseErrorBoundary>
    );
}
