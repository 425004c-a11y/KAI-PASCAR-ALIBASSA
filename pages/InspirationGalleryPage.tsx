import React from 'react';
import { InspirationGallery } from '../components/InspirationGallery';

interface InspirationGalleryPageProps {
    header: React.ReactNode;
    footer: React.ReactNode;
    onGenerateClick: (prompt: string) => void;
}

export const InspirationGalleryPage: React.FC<InspirationGalleryPageProps> = ({ header, footer, onGenerateClick }) => {
    return (
        <div className="bg-transparent font-sans antialiased">
            {header}
            <main>
                <InspirationGallery onGenerateClick={onGenerateClick} />
            </main>
            {footer}
        </div>
    );
};