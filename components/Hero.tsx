import React, { useState, useEffect, memo } from 'react';
import { Button } from './Button';
import { SparklesIcon, PencilRulerIcon } from './Icons';
import { heroExamplePrompts, inspirationGalleryImages } from '../constants';
import { fetchPromptSuggestions } from '../utils/promptSuggestions';

interface HeroProps {
  onGenerateClick: (prompt: string) => void;
  isLoggedIn?: boolean;
}

export const Hero: React.FC<HeroProps> = memo(({ onGenerateClick, isLoggedIn = false }) => {
  const [prompt, setPrompt] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const slideshowTimer = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % inspirationGalleryImages.length);
    }, 5000); // 5 seconds interval

    return () => clearInterval(slideshowTimer);
  }, []);

  useEffect(() => {
    const getSuggestions = async () => {
      setIsLoadingSuggestions(true);
      try {
        const fetchedSuggestions = await fetchPromptSuggestions();
        if (fetchedSuggestions && fetchedSuggestions.length > 0) {
          setSuggestions(fetchedSuggestions);
        } else {
          setSuggestions(heroExamplePrompts);
        }
      } catch (error) {
        console.error("Failed to fetch suggestions, using fallback.", error);
        setSuggestions(heroExamplePrompts);
      } finally {
        setIsLoadingSuggestions(false);
      }
    };
    getSuggestions();
  }, []);


  const handleGenerate = () => {
    onGenerateClick(prompt);
  };
  
  const handlePromptSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  return (
    <section className="min-h-[90vh] py-24 md:py-32 text-center relative overflow-hidden flex items-center justify-center">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {inspirationGalleryImages.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-10"></div>

      <div className="container mx-auto px-6 relative z-20">
        <h1 
          className="text-4xl md:text-7xl font-extrabold leading-tight tracking-tighter mb-4 text-white fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          The Future of Architectural Visualization
        </h1>
        <p 
          className="max-w-3xl mx-auto text-lg md:text-xl text-white/70 mb-10 fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          KDC Render converts sketches, Revit/ArchiCAD exports, and 3D models into photorealistic renders that preserve your exact design intent—<span className="text-gold">instantly</span>.
        </p>
        
        <div 
          className="max-w-3xl mx-auto fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <div className="relative flex flex-col sm:flex-row items-center gap-4 bg-black/50 backdrop-blur-md border border-white/20 rounded-lg p-2 shadow-2xl">
            <div className="relative w-full">
              <PencilRulerIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
              <input 
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Scandinavian morning — warm light, soft shadows, oak finishes"
                className="w-full bg-transparent text-white placeholder-white/50 pl-12 pr-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
            <Button 
              variant="primary" 
              className="w-full sm:w-auto flex-shrink-0"
              onClick={handleGenerate}
            >
              <span className="flex items-center justify-center space-x-2">
                <SparklesIcon className="w-5 h-5" />
                <span>{isLoggedIn ? 'Upload & Render' : "Get Started — It's Free"}</span>
              </span>
            </Button>
          </div>
          <div 
            className="flex justify-center items-center gap-2 mt-6 flex-wrap fade-in-up"
            style={{ animationDelay: '0.8s' }}
          >
              <span className="text-sm text-white/50 mr-2">Ideas</span>
              {isLoadingSuggestions ? (
                Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="bg-white/10 animate-pulse h-6 w-32 rounded-full"></div>
                ))
              ) : (
                suggestions.map(p => (
                  <button 
                    key={p} 
                    onClick={() => handlePromptSuggestionClick(p)} 
                    className="text-xs text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-all duration-200 border border-transparent hover:border-white/30"
                  >
                    {p}
                  </button>
                ))
              )}
          </div>
        </div>
      </div>
    </section>
  );
});