import React from 'react';
import { showcaseImages } from '../constants';

export const AnimatedShowcase: React.FC = () => {
    // Duplicate the array for a seamless loop
    const images = [...showcaseImages, ...showcaseImages];

    return (
        <section className="py-12 bg-black relative w-full overflow-hidden">
            <div className="w-full inline-flex flex-nowrap">
                <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 animate-infinite-scroll hover:[animation-play-state:paused]">
                    {images.map((image, index) => (
                        <li key={index} className="flex-shrink-0 w-80 h-52">
                            <img 
                                src={image.src} 
                                alt={image.alt}
                                className="w-full h-full object-cover rounded-lg shadow-xl"
                                loading="lazy"
                            />
                        </li>
                    ))}
                </ul>
            </div>
            <div className="absolute top-0 left-0 w-1/12 h-full bg-gradient-to-r from-black to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-1/12 h-full bg-gradient-to-l from-black to-transparent pointer-events-none"></div>
        </section>
    );
}