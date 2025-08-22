import React from 'react';
import { DesignMode } from '../types';
import { FileText } from 'lucide-react';

interface ContentPageProps {
  mode: DesignMode;
}

const getContainerStyles = (mode: DesignMode) => {
  switch (mode) {
    case 'minimalist':
      return 'bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 md:p-8 shadow-xl';
    case 'vibrant':
      return 'bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 md:p-10 shadow-2xl';
    case 'professional':
      return 'bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8 shadow-2xl';
    default:
      return 'bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 md:p-8 shadow-xl';
  }
};

const getTitleStyles = (mode: DesignMode) => {
  switch (mode) {
    case 'minimalist':
      return 'text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent';
    case 'vibrant':
      return 'text-4xl lg:text-5xl font-black text-white drop-shadow-2xl';
    case 'professional':
      return 'text-4xl lg:text-5xl font-black bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent';
    default:
      return 'text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent';
  }
};

const getSubtitleStyles = (mode: DesignMode) => {
  switch (mode) {
    case 'minimalist':
      return 'text-sm md:text-lg text-gray-600 font-medium mt-2 md:mt-4';
    case 'vibrant':
      return 'text-sm md:text-lg text-white/90 drop-shadow-lg mt-2 md:mt-4';
    case 'professional':
      return 'text-sm md:text-lg text-gray-400 mt-2 md:mt-4';
    default:
      return 'text-sm md:text-lg text-gray-600 font-medium mt-2 md:mt-4';
  }
};

const getSectionTitleStyles = (mode: DesignMode) => {
  switch (mode) {
    case 'minimalist':
      return 'text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-4';
    case 'vibrant':
      return 'text-xl md:text-2xl font-bold text-white mb-2 md:mb-4 drop-shadow-lg';
    case 'professional':
      return 'text-xl md:text-2xl font-bold text-white mb-2 md:mb-4';
    default:
      return 'text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-4';
  }
};

const getParagraphStyles = (mode: DesignMode) => {
  switch (mode) {
    case 'minimalist':
      return 'text-sm md:text-base text-gray-700 leading-relaxed';
    case 'vibrant':
      return 'text-sm md:text-base text-white/80 leading-relaxed';
    case 'professional':
      return 'text-sm md:text-base text-gray-400 leading-relaxed';
    default:
      return 'text-sm md:text-base text-gray-700 leading-relaxed';
  }
};

export default function TermsOfServicePage({ mode }: ContentPageProps) {
  return (
    <div className={`max-w-4xl mx-auto space-y-8 md:space-y-12 animate-fade-in-up px-4 md:px-0`}>
      <div className="text-center">
        <div className="flex justify-center items-center gap-2 md:gap-4 mb-2 md:mb-4">
          <FileText className={`w-8 h-8 md:w-12 md:h-12 ${
            mode === 'minimalist' ? 'text-gray-800' : mode === 'vibrant' ? 'text-white drop-shadow-lg' : 'text-indigo-400'
          }`} />
          <h1 className={getTitleStyles(mode)}>Terms of Service</h1>
        </div>
        <p className={getSubtitleStyles(mode)}>
          By using our service, you agree to these terms.
        </p>
      </div>

      <div className={getContainerStyles(mode)}>
        <h2 className={getSectionTitleStyles(mode)}>Introduction</h2>
        <p className={`${getParagraphStyles(mode)} mb-4 md:mb-6`}>
          Welcome to ColorCraft Pro! These Terms of Service ("Terms") govern your access to and use of our services, including our website, applications, and any content or functionality offered.
        </p>
        
        <h2 className={getSectionTitleStyles(mode)}>User Conduct</h2>
        <p className={`${getParagraphStyles(mode)} mb-4 md:mb-6`}>
          You agree to use our services responsibly and legally. You must not:
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Misuse or interfere with our services.</li>
            <li>Attempt to gain unauthorized access to our systems.</li>
            <li>Use the service for any illegal or unauthorized purpose.</li>
          </ul>
        </p>
        
        <h2 className={getSectionTitleStyles(mode)}>Intellectual Property</h2>
        <p className={getParagraphStyles(mode)}>
          All content and materials on the service are the property of ColorCraft Pro or its licensors. You may not reproduce, distribute, or create derivative works from our content without our explicit permission.
        </p>
      </div>
    </div>
  );
}