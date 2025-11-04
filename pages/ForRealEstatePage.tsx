import React from 'react';

interface ForRealEstatePageProps {
    header: React.ReactNode;
    footer: React.ReactNode;
}

export const ForRealEstatePage: React.FC<ForRealEstatePageProps> = ({ header, footer }) => {
    return (
        <div className="bg-transparent font-sans antialiased">
            {header}
            <main className="min-h-[calc(100vh-200px)] flex items-center justify-center">
                <div className="text-center py-20">
                    <h1 className="text-4xl font-bold mb-4">Solutions for Real Estate</h1>
                    <p className="text-white/70 text-lg">This feature is coming soon. Stay tuned!</p>
                </div>
            </main>
            {footer}
        </div>
    );
};