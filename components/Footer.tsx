import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('This feature is coming soon!');
  };

  return (
    <footer className="border-t border-white/10">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
            <p className="text-sm text-white/80 font-semibold">
                KDC Render — powered by KAI DESIGN CENTER CO.,LTD
            </p>
          <div className="text-sm text-white/50">
            <p className="mb-2 md:mb-0">© {currentYear} KAI DESIGN CENTER CO.,LTD. All rights reserved.</p>
            <div className="space-x-4">
              <a href="#" onClick={handleComingSoon} className="hover:text-gold transition-colors">Terms</a>
              <span>·</span>
              <a href="#" onClick={handleComingSoon} className="hover:text-gold transition-colors">Privacy</a>
              <span>·</span>
              <a href="#" onClick={handleComingSoon} className="hover:text-gold transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};