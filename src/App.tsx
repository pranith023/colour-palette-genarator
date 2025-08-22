import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PaletteGenerator from './components/PaletteGenerator';
import InspirationGallery from './components/InspirationGallery';
import AnimatedBackground from './components/AnimatedBackground';
import AboutPage from './components/AboutPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfServicePage from './components/TermsOfServicePage';
import APIDocsPage from './components/APIDocsPage';
import { DesignMode } from './types';

function App() {
  const [currentMode, setCurrentMode] = useState<DesignMode>('minimalist');
  const [currentPage, setCurrentPage] = useState<'generator' | 'inspiration' | 'about' | 'privacy' | 'terms' | 'api'>('generator');

  const getBackgroundStyles = () => {
    switch (currentMode) {
      case 'minimalist':
        return 'bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen transition-all duration-1000';
      case 'vibrant':
        return 'bg-gradient-to-br from-pink-100 via-purple-50 via-indigo-50 to-cyan-50 min-h-screen transition-all duration-1000';
      case 'professional':
        return 'bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 min-h-screen transition-all duration-1000';
      default:
        return 'bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen';
    }
  };

  const getTabStyles = (tab: 'generator' | 'inspiration') => {
    const isActive = (currentPage === 'generator' && tab === 'generator') || (currentPage === 'inspiration' && tab === 'inspiration');
    const baseStyles = "px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform-gpu relative overflow-hidden";
    
    if (isActive) {
      switch (currentMode) {
        case 'minimalist':
          return `${baseStyles} bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-xl scale-105`;
        case 'vibrant':
          return `${baseStyles} bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-xl scale-105`;
        case 'professional':
          return `${baseStyles} bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl scale-105`;
        default:
          return `${baseStyles} bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-xl scale-105`;
      }
    }
    
    switch (currentMode) {
      case 'minimalist':
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-lg hover:scale-105 backdrop-blur-sm border border-gray-200/50`;
      case 'vibrant':
        return `${baseStyles} text-gray-700 hover:text-gray-900 hover:bg-white/80 hover:shadow-lg hover:scale-105 backdrop-blur-sm border border-white/50`;
      case 'professional':
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-lg hover:scale-105 backdrop-blur-sm border border-gray-200/50`;
      default:
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-lg hover:scale-105 backdrop-blur-sm border border-gray-200/50`;
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage mode={currentMode} />;
      case 'privacy':
        return <PrivacyPolicyPage mode={currentMode} />;
      case 'terms':
        return <TermsOfServicePage mode={currentMode} />;
      case 'api':
        return <APIDocsPage mode={currentMode} />;
      case 'inspiration':
        return <InspirationGallery />;
      case 'generator':
      default:
        return <PaletteGenerator mode={currentMode} />;
    }
  };

  return (
    <div className={`${getBackgroundStyles()} flex flex-col`}>
      <AnimatedBackground mode={currentMode} />
      
      <Header currentMode={currentMode} onModeChange={setCurrentMode} />
      
      <main className="flex-1 px-8 py-16">
        {currentMode === 'professional' ? (
          <div className="space-y-20">
            <div className="text-center mb-16">
              <div className="flex justify-center gap-6 mb-12">
                <button
                  onClick={() => setCurrentPage('generator')}
                  className={getTabStyles('generator')}
                >
                  <span className="relative z-10 text-xl">🎨 Palette Generator</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </button>
                <button
                  onClick={() => setCurrentPage('inspiration')}
                  className={getTabStyles('inspiration')}
                >
                  <span className="relative z-10 text-xl">✨ Design Inspiration</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </button>
              </div>
            </div>
            
            {renderContent()}
          </div>
        ) : (
          renderContent()
        )}
      </main>
      
      <Footer mode={currentMode} onLinkClick={setCurrentPage} />
    </div>
  );
}

export default App;