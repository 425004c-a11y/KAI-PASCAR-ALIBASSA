import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { Features } from '../components/Features';
import { Community } from '../components/Community';
import { Pricing } from '../components/Pricing';
import { TechSecurity } from '../components/TechSecurity';
import { About } from '../components/About';
import { Footer } from '../components/Footer';
import { ValueProps } from '../components/ValueProps';
import { InspirationGallery } from '../components/InspirationGallery';

interface LandingPageProps {
    onGetStartedClick: () => void;
    onSignInClick: () => void;
    isAdmin: boolean;
    isPro: boolean;
    onUpgradeToPro: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStartedClick, onSignInClick, isAdmin, isPro, onUpgradeToPro }) => {
    
    const handleLoggedOutSearch = (query: string) => {
        console.log("Search triggered while logged out for:", query);
        // Prompt user to sign in to use search
        onSignInClick();
    };

    return (
        <div className="bg-transparent font-sans antialiased">
            <Header
                isLoggedIn={false}
                isAdmin={false}
                onUploadClick={onSignInClick}
                onNewProjectClick={() => {}} // Not visible
                onSignInClick={onSignInClick}
                onSignOutClick={() => {}} // Not visible
                onToolSelect={onSignInClick}
                onSearch={handleLoggedOutSearch}
            />
            <main>
                <Hero onGenerateClick={onGetStartedClick} isLoggedIn={false} />
                <ValueProps />
                <HowItWorks />
                <Features />
                <InspirationGallery onGenerateClick={onGetStartedClick} />
                <Community />
                <Pricing isAdmin={isAdmin} isPro={isPro} onUpgradeToPro={onUpgradeToPro} onGetStartedClick={onGetStartedClick} />
                <TechSecurity />
                <About />
            </main>
            <Footer />
        </div>
    );
};