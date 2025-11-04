import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';
import { KaiDesignCenterLogo, PlusIcon, SearchIcon, UploadIcon, UserIcon, ChevronDownIcon } from './Icons';
import { generationTools, exploreMenuItems, solutionsMenuItems, affiliateMenuItems } from '../constants';
import { Dropdown } from './Dropdown';

type PageView = 'dashboard' | 'inspiration' | 'community' | 'trending' | 'blog' | 'architects' | 'designers' | 'realestate' | 'students' | 'becomeAffiliate' | 'affiliateDashboard' | 'terms';

interface HeaderProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
  onUploadClick: () => void;
  onNewProjectClick: () => void;
  onSignInClick: () => void;
  onSignOutClick: () => void;
  onToolSelect: (toolName: string) => void;
  onSearch: (query: string) => void;
  onNavigate?: (page: PageView) => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, isAdmin, onUploadClick, onNewProjectClick, onSignInClick, onSignOutClick, onToolSelect, onSearch, onNavigate = () => {} }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('This feature is coming soon!');
  };
  
  const handleNavigate = (page: PageView) => {
    onNavigate(page);
  };
  
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Left side: Logo */}
        <div className="flex-1 flex justify-start">
          <button onClick={() => isLoggedIn ? handleNavigate('dashboard') : window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-white hover:text-gray-300 transition-colors">
            <KaiDesignCenterLogo className="h-16 w-auto" />
          </button>
        </div>

        {/* Middle: Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
            <Dropdown label="AI Tools">
                {isLoggedIn ? (
                    <div className="w-80 bg-gray-900 border border-white/10 rounded-md shadow-lg py-4 px-2">
                        <div className="px-2 pb-2 border-b border-white/10 mb-2">
                            <button onClick={onNewProjectClick} className="w-full text-left px-2 py-2 text-sm text-white/80 hover:bg-white/10 flex items-center gap-3 transition-colors rounded-md">
                                <PlusIcon className="w-5 h-5" />
                                <span>New Project</span>
                            </button>
                            <button onClick={onUploadClick} className="w-full text-left px-2 py-2 text-sm text-white/80 hover:bg-white/10 flex items-center gap-3 transition-colors rounded-md">
                                <UploadIcon className="w-5 h-5" />
                                <span>Upload & Render</span>
                            </button>
                        </div>
                        <div className="px-2">
                            <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-2 px-2">Generation Tools</h4>
                            {generationTools.map(tool => (
                                <button key={tool.name} onClick={() => onToolSelect(tool.name)} className="w-full text-left px-2 py-2 text-sm text-white/80 hover:bg-white/10 flex items-center justify-between transition-colors rounded-md">
                                    <span>{tool.name}</span>
                                    {tool.status && (
                                        <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${tool.status === 'New' ? 'bg-blue-500 text-white' : 'bg-green-600 text-white'}`}>
                                            {tool.status}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="w-64 bg-gray-900 border border-white/10 rounded-md shadow-lg p-4">
                        <p className="text-sm text-white/70 mb-4">Sign in to access the full suite of powerful AI rendering tools.</p>
                        <Button variant="primary" className="w-full" onClick={onSignInClick}>Sign In</Button>
                    </div>
                )}
            </Dropdown>

            <Dropdown label="Explore">
                <div className="w-60 bg-gray-900 border border-white/10 rounded-md shadow-lg p-2">
                    {exploreMenuItems.map(item => (
                         <button
                            key={item.label}
                            onClick={() => {
                                if (!isLoggedIn) {
                                    item.href === '#inspiration-gallery' ? document.getElementById('inspiration-gallery')?.scrollIntoView() : onSignInClick();
                                } else {
                                    switch(item.label) {
                                        case 'Inspiration Gallery': handleNavigate('inspiration'); break;
                                        case 'Community Showcase': handleNavigate('community'); break;
                                        case 'Trending Renders': handleNavigate('trending'); break;
                                        case 'Blog & Tutorials': handleNavigate('blog'); break;
                                        default: handleComingSoon;
                                    }
                                }
                            }}
                            className="w-full text-left block px-4 py-2 text-sm text-white/80 hover:bg-white/10 transition-colors rounded-md"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </Dropdown>

            <Dropdown label="Solutions">
                 <div className="w-60 bg-gray-900 border border-white/10 rounded-md shadow-lg p-2">
                    {solutionsMenuItems.map(item => (
                        <button 
                            key={item.label} 
                            onClick={() => {
                                if (!isLoggedIn) {
                                    onSignInClick();
                                } else {
                                    switch(item.label) {
                                        case 'For Architects': handleNavigate('architects'); break;
                                        case 'For Interior Designers': handleNavigate('designers'); break;
                                        case 'For Real Estate': handleNavigate('realestate'); break;
                                        case 'For Students': handleNavigate('students'); break;
                                        default: handleComingSoon;
                                    }
                                }
                            }}
                            className="w-full text-left block px-4 py-2 text-sm text-white/80 hover:bg-white/10 transition-colors rounded-md">
                            {item.label}
                        </button>
                    ))}
                </div>
            </Dropdown>

            <Dropdown label="Affiliate">
                <div className="w-60 bg-gray-900 border border-white/10 rounded-md shadow-lg p-2">
                    {affiliateMenuItems.map(item => (
                        <button 
                            key={item.label} 
                            onClick={() => {
                                if (!isLoggedIn) {
                                    onSignInClick();
                                } else {
                                    switch(item.label) {
                                        case 'Become an Affiliate': handleNavigate('becomeAffiliate'); break;
                                        case 'Affiliate Dashboard': handleNavigate('affiliateDashboard'); break;
                                        case 'Terms & Conditions': handleNavigate('terms'); break;
                                        default: handleComingSoon;
                                    }
                                }
                            }}
                            className="w-full text-left block px-4 py-2 text-sm text-white/80 hover:bg-white/10 transition-colors rounded-md">
                            {item.label}
                        </button>
                    ))}
                </div>
            </Dropdown>
        </nav>

        {/* Right side: Actions */}
        <div className="flex-1 flex justify-end">
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            <div ref={searchContainerRef} className="flex items-center">
              <form onSubmit={handleSearchSubmit}>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className={`bg-black/30 border-b border-white/20 focus:border-gold focus:ring-0 focus:outline-none text-white transition-all duration-300 ease-in-out text-sm ${
                    isSearchOpen ? 'w-40 sm:w-56 px-2 py-1 opacity-100' : 'w-0 p-0 opacity-0'
                  }`}
                />
              </form>
              <button 
                onClick={() => setIsSearchOpen(prev => !prev)}
                className="text-white/70 hover:text-white transition-colors p-2"
                aria-label="Toggle search"
              >
                <SearchIcon className="h-5 w-5" />
              </button>
            </div>
            
            {isLoggedIn ? (
             <>
                <div className="relative">
                    <button 
                        onClick={onSignOutClick}
                        className="text-white/70 hover:text-white transition-colors p-2"
                        aria-label="Sign Out"
                    >
                        <UserIcon className="h-6 w-6" />
                    </button>
                    {isAdmin && (
                        <span className="absolute -top-1 -right-3 bg-gold text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                            ADMIN
                        </span>
                    )}
                </div>
             </>
          ) : (
            <Button 
              variant="primary" 
              className="text-sm !px-4 !py-2"
              onClick={onSignInClick}
            >
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};