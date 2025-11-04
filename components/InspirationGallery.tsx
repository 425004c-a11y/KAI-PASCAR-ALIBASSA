import React, { useState, memo } from 'react';
import { inspirationGalleryImages } from '../constants';
import { ImageDetailModal } from './ImageDetailModal';

interface InspirationGalleryProps {
  onGenerateClick: (prompt: string) => void;
}

interface Image {
    src: string;
    alt: string;
    prompt: string;
}

export const InspirationGallery: React.FC<InspirationGalleryProps> = memo(({ onGenerateClick }) => {
    const [selectedImage, setSelectedImage] = useState<Image | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleImageClick = (image: Image) => {
        setSelectedImage(image);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedImage(null);
    };

    const handleUsePrompt = (prompt: string) => {
        setIsModalOpen(false);
        onGenerateClick(prompt);
    };
    
    return (
        <>
            <section id="inspiration-gallery" className="py-20 bg-transparent">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Inspiration Gallery</h2>
                        <p className="text-lg text-white/70 max-w-2xl mx-auto">Explore what's possible. Click any image to see the prompt that created it.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {inspirationGalleryImages.map((image, index) => (
                            <div 
                                key={index} 
                                className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
                                onClick={() => handleImageClick(image)}
                            >
                                <img 
                                    src={image.src} 
                                    alt={image.alt} 
                                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <p className="text-white text-sm font-semibold drop-shadow-md truncate">{image.prompt}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <ImageDetailModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                image={selectedImage}
                onUsePrompt={handleUsePrompt}
            />
        </>
    );
});