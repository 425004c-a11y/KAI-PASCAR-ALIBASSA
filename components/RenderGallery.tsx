import React, { useRef, memo } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, UploadIcon, VideoIcon, SubtitlesIcon, DownloadIcon } from './Icons';
import { Button } from './Button';

export interface Annotation {
  timestamp: number;
  text?: string;
  sound?: string;
}

export interface UserRender {
  imageUrl?: string;
  videoUrl?: string;
  title: string;
  type: 'image' | 'video';
  annotations?: Annotation[];
}

interface RenderGalleryProps {
  renders: UserRender[];
  onUploadClick: () => void;
}

export const RenderGallery: React.FC<RenderGalleryProps> = memo(({ renders, onUploadClick }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };
    
    const handleDownload = (render: UserRender) => {
        const link = document.createElement('a');
        link.href = render.imageUrl || render.videoUrl!;
        
        const safeTitle = render.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const filename = `kdc-${safeTitle.substring(0, 50) || 'render'}.${render.type === 'image' ? 'png' : 'mp4'}`;
        
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (renders.length === 0) {
        return (
             <section className="py-20 bg-gray-900/20">
                <div className="container mx-auto px-6 text-center">
                    <UploadIcon className="w-16 h-16 text-white/20 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4">No projects yet.</h2>
                    <p className="text-white/60 mb-8 max-w-lg mx-auto">Upload a sketch or model to get started.</p>
                    <Button onClick={onUploadClick} variant="primary">Upload your sketch or model</Button>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20 bg-gray-900/20">
            <div className="container mx-auto px-6">
                 <div className="flex justify-between items-center mb-12">
                     <h2 className="text-3xl md:text-4xl font-bold">Your Renders</h2>
                     <div className="hidden md:flex items-center space-x-2">
                        <button 
                            onClick={() => scroll('left')} 
                            className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white focus:outline-none focus:ring-2 focus:ring-gold"
                            aria-label="Scroll left"
                        >
                            <ArrowLeftIcon className="w-6 h-6"/>
                        </button>
                         <button 
                            onClick={() => scroll('right')} 
                            className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white focus:outline-none focus:ring-2 focus:ring-gold"
                            aria-label="Scroll right"
                        >
                            <ArrowRightIcon className="w-6 h-6"/>
                        </button>
                    </div>
                </div>

                <div ref={scrollContainerRef} className="flex overflow-x-auto space-x-8 pb-4 snap-x snap-mandatory scrollbar-hide">
                    {renders.map((item, index) => (
                        <div key={index} className="snap-center flex-shrink-0 w-full sm:w-2/3 md:w-1/2 lg:w-2/5 xl:w-1/3 group relative overflow-hidden rounded-lg shadow-lg">
                            {item.type === 'image' && item.imageUrl && (
                                <img src={item.imageUrl} alt={item.title} className="w-full h-96 object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                            )}
                            {item.type === 'video' && item.videoUrl && (
                                <video src={item.videoUrl} autoPlay loop muted playsInline className="w-full h-96 object-cover" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 items-end">
                                {item.type === 'video' && (
                                    <div className="bg-black/50 backdrop-blur-sm p-2 rounded-full">
                                        <VideoIcon className="w-5 h-5 text-white" />
                                    </div>
                                )}
                                {item.annotations && item.annotations.length > 0 && (
                                     <div className="bg-black/50 backdrop-blur-sm p-2 rounded-full" title="Contains audio/text annotations">
                                        <SubtitlesIcon className="w-5 h-5 text-white" />
                                    </div>
                                )}
                                <button
                                    onClick={() => handleDownload(item)}
                                    aria-label="Download render"
                                    title="Download"
                                    className="bg-black/50 backdrop-blur-sm p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold hover:text-black focus:opacity-100 focus:ring-2 focus:ring-gold focus:outline-none"
                                >
                                    <DownloadIcon className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                                <h3 className="text-xl font-bold mb-2 drop-shadow-md truncate" title={item.title}>{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});