import React, { useEffect } from 'react';
import { Button } from './Button';
import { CloseIcon, SparklesIcon } from './Icons';

interface Image {
    src: string;
    alt: string;
    prompt: string;
}

interface ImageDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUsePrompt: (prompt: string) => void;
    image: Image | null;
}

export const ImageDetailModal: React.FC<ImageDetailModalProps> = ({ isOpen, onClose, onUsePrompt, image }) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen || !image) return null;

    return (
        <div 
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 transition-opacity duration-300 animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="bg-gray-900 border border-white/10 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] relative flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="image-detail-modal-title"
            >
                <h2 id="image-detail-modal-title" className="sr-only">Image Details</h2>
                <img src={image.src} alt={image.alt} className="w-full h-auto max-h-[calc(90vh-120px)] object-contain bg-black" />
                <div className="p-6 bg-gray-900/50 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-white/80 font-mono text-sm flex-1">{image.prompt}</p>
                    <Button variant="primary" onClick={() => onUsePrompt(image.prompt)} className="flex-shrink-0">
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        Use this Prompt
                    </Button>
                </div>
                <button onClick={onClose} className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors z-20">
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};