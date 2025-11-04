import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { RenderGallery, UserRender } from './components/RenderGallery';
import { RenderModal } from './components/RenderModal';
import { NewProjectModal } from './components/NewProjectModal';
import { LandingPage } from './pages/LandingPage';
import { SignUpPage } from './pages/SignUpPage';
import { SignInPage } from './pages/SignInPage';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { ChatBot } from './components/ChatBot';
import { InspirationGallery } from './components/InspirationGallery';
import { PresetGallery } from './components/PresetGallery';
import { ProjectGallery } from './components/ProjectGallery';
import { Quality } from './utils/promptBuilder';
import { InspirationGalleryPage } from './pages/InspirationGalleryPage';
import { CommunityShowcasePage } from './pages/CommunityShowcasePage';
import { TrendingRendersPage } from './pages/TrendingRendersPage';
import { BlogAndTutorialsPage } from './pages/BlogAndTutorialsPage';
import { ForArchitectsPage } from './pages/ForArchitectsPage';
import { ForInteriorDesignersPage } from './pages/ForInteriorDesignersPage';
import { ForRealEstatePage } from './pages/ForRealEstatePage';
import { ForStudentsPage } from './pages/ForStudentsPage';
import { BecomeAnAffiliatePage } from './pages/BecomeAnAffiliatePage';
import { AffiliateDashboardPage } from './pages/AffiliateDashboardPage';
import { TermsAndConditionsPage } from './pages/TermsAndConditionsPage';

export interface Project {
  name: string;
  description: string;
}

export interface UserPreset {
  name: string;
  styles: { name: string; description: string; }[];
  customStyle: string;
  material: string;
  finish: string;
  lighting: string;
  roughness: number;
  metallic: number;
  quality: Quality;
  creativity: number;
}

type PageView = 'dashboard' | 'inspiration' | 'community' | 'trending' | 'blog' | 'architects' | 'designers' | 'realestate' | 'students' | 'becomeAffiliate' | 'affiliateDashboard' | 'terms';

const App: React.FC = () => {
  const [isRenderModalOpen, setIsRenderModalOpen] = useState(false);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [userRenders, setUserRenders] = useState<UserRender[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [initialPrompt, setInitialPrompt] = useState('');
  const [initialTool, setInitialTool] = useState('');
  const [authView, setAuthView] = useState<'landing' | 'signup' | 'signin'>('landing');
  const [userPresets, setUserPresets] = useState<UserPreset[]>([]);
  const [initialPreset, setInitialPreset] = useState<UserPreset | null>(null);
  const [currentPage, setCurrentPage] = useState<PageView>('dashboard');

  const handleOpenRenderModal = useCallback(() => setIsRenderModalOpen(true), []);
  const handleCloseRenderModal = useCallback(() => {
    setIsRenderModalOpen(false);
    setInitialPrompt('');
    setInitialTool('');
    setInitialPreset(null);
  }, []);

  const handleOpenNewProjectModal = useCallback(() => setIsNewProjectModalOpen(true), []);
  const handleCloseNewProjectModal = useCallback(() => setIsNewProjectModalOpen(false), []);

  const handleLoginSuccess = useCallback((isAdminLogin: boolean) => {
    setIsLoggedIn(true);
    setIsAdmin(isAdminLogin);
    setCurrentPage('dashboard');
  }, []);
  
  const handleLogout = useCallback(() => {
      setIsLoggedIn(false);
      setIsAdmin(false);
      setIsPro(false);
      setUserRenders([]);
      setProjects([]);
      setUserPresets([]);
      setAuthView('landing');
      setCurrentPage('dashboard');
  }, []);
  
  const handleHeroGenerate = useCallback((prompt: string) => {
    setInitialPrompt(prompt);
    if (isLoggedIn) {
        handleOpenRenderModal();
    } else {
        setAuthView('signup');
    }
  }, [isLoggedIn, handleOpenRenderModal]);

  const handleToolSelect = useCallback((toolName: string) => {
    setInitialTool(toolName);
    handleOpenRenderModal();
  }, [handleOpenRenderModal]);

  const handleUpgradeToPro = useCallback(() => {
    setIsPro(true);
    // In a real app, this would also involve an API call to update the user's status on the backend.
    alert("Payment successful! Your account has been upgraded to Pro.");
  }, []);

  const addRender = useCallback((newRender: UserRender) => {
    setUserRenders(prevRenders => [newRender, ...prevRenders]);
  }, []);
  
  const handleCreateProject = useCallback((project: Project) => {
    setProjects(prevProjects => [project, ...prevProjects]);
    console.log('New Project Created:', project);
    handleCloseNewProjectModal();
  }, [handleCloseNewProjectModal]);

  const handleSearch = useCallback((query: string) => {
    // In a real app, this would filter projects or renders
    console.log('Searching for:', query);
    alert(`Search submitted for: "${query}".\nCheck the console for details.`);
  }, []);

  const handleAddPreset = useCallback((preset: UserPreset) => {
    setUserPresets(prev => [preset, ...prev]);
    alert(`Preset "${preset.name}" has been saved!`);
  }, []);

  const handleApplyPreset = useCallback((preset: UserPreset) => {
    setInitialPreset(preset);
    handleOpenRenderModal();
  }, [handleOpenRenderModal]);

  const navigateTo = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    // Shared Header for all logged-in views
    const loggedInHeader = (
        <Header 
            isLoggedIn={isLoggedIn}
            isAdmin={isAdmin}
            onUploadClick={handleOpenRenderModal}
            onNewProjectClick={handleOpenNewProjectModal}
            onSignInClick={() => {}} // Should not be visible
            onSignOutClick={handleLogout}
            onToolSelect={handleToolSelect}
            onSearch={handleSearch}
            onNavigate={navigateTo}
        />
    );

    // Render content based on authentication state
    if (isLoggedIn) {
      // Render different pages based on the currentPage state
      switch (currentPage) {
        case 'inspiration':
          return <InspirationGalleryPage header={loggedInHeader} footer={<Footer />} onGenerateClick={handleHeroGenerate} />;
        case 'community':
          return <CommunityShowcasePage header={loggedInHeader} footer={<Footer />} />;
        case 'trending':
          return <TrendingRendersPage header={loggedInHeader} footer={<Footer />} />;
        case 'blog':
          return <BlogAndTutorialsPage header={loggedInHeader} footer={<Footer />} />;
        case 'architects':
            return <ForArchitectsPage header={loggedInHeader} footer={<Footer />} />;
        case 'designers':
            return <ForInteriorDesignersPage header={loggedInHeader} footer={<Footer />} />;
        case 'realestate':
            return <ForRealEstatePage header={loggedInHeader} footer={<Footer />} />;
        case 'students':
            return <ForStudentsPage header={loggedInHeader} footer={<Footer />} />;
        case 'becomeAffiliate':
            return <BecomeAnAffiliatePage header={loggedInHeader} footer={<Footer />} />;
        case 'affiliateDashboard':
            return <AffiliateDashboardPage header={loggedInHeader} footer={<Footer />} />;
        case 'terms':
            return <TermsAndConditionsPage header={loggedInHeader} footer={<Footer />} />;
        case 'dashboard':
        default:
          return (
            <div className="bg-transparent font-sans antialiased">
              {loggedInHeader}
              <main>
                <Hero onGenerateClick={handleHeroGenerate} isLoggedIn={true} />
                <ProjectGallery projects={projects} onNewProjectClick={handleOpenNewProjectModal} />
                <RenderGallery renders={userRenders} onUploadClick={handleOpenRenderModal} />
                <PresetGallery presets={userPresets} onApplyPreset={handleApplyPreset} onNewPresetClick={handleOpenRenderModal} />
                <InspirationGallery onGenerateClick={handleHeroGenerate} />
                <HowItWorks />
                <Features />
              </main>
              <Footer />
              <RenderModal 
                isOpen={isRenderModalOpen} 
                onClose={handleCloseRenderModal} 
                onRenderComplete={addRender}
                onSavePreset={handleAddPreset}
                initialPrompt={initialPrompt}
                initialTool={initialTool}
                initialPreset={initialPreset}
              />
              <NewProjectModal
                isOpen={isNewProjectModalOpen}
                onClose={handleCloseNewProjectModal}
                onProjectCreated={handleCreateProject}
              />
            </div>
          );
      }
    }
  
    // Logged-out Views
    switch (authView) {
      case 'signup':
        return <SignUpPage onSignUpSuccess={handleLoginSuccess} onNavigateToSignIn={() => setAuthView('signin')} />;
      case 'signin':
        return <SignInPage onSignInSuccess={handleLoginSuccess} onNavigateToSignUp={() => setAuthView('signup')} />;
      case 'landing':
      default:
        return <LandingPage 
          onGetStartedClick={() => setAuthView('signup')} 
          onSignInClick={() => setAuthView('signin')}
          isAdmin={isAdmin}
          isPro={isPro}
          onUpgradeToPro={handleUpgradeToPro} 
        />;
    }
  };

  return (
    <>
      {renderPage()}
      <ChatBot />
    </>
  );
};

export default App;