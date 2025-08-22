import React from 'react';
import { DesignMode } from '../types';
import { Heart, Globe } from 'lucide-react';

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

export default function AboutPage({ mode }: ContentPageProps) {
  return (
    <div className={`max-w-4xl mx-auto space-y-8 md:space-y-12 animate-fade-in-up px-4 md:px-0`}>
      <div className="text-center">
        <div className="flex justify-center items-center gap-2 md:gap-4 mb-2 md:mb-4">
          <Globe className={`w-8 h-8 md:w-12 md:h-12 ${
            mode === 'minimalist' ? 'text-gray-800' : mode === 'vibrant' ? 'text-white drop-shadow-lg' : 'text-indigo-400'
          }`} />
          <h1 className={getTitleStyles(mode)}>About Us</h1>
        </div>
        <p className={getSubtitleStyles(mode)}>
          A passion for pixels and palettes drives our mission to empower creators.
        </p>
      </div>

      <div className={getContainerStyles(mode)}>
        <h2 className={getSectionTitleStyles(mode)}>Our Story</h2>
        <p className={`${getParagraphStyles(mode)} mb-4 md:mb-6`}>
          ColorCraft Pro was founded with a simple goal: to make professional-grade color tools accessible to everyone. We believe that great design starts with great color, and our platform is built to inspire and streamline the creative process. From hobbyists to large agencies, our intuitive interface and powerful algorithms help you find the perfect palette every time.
        </p>
        
        <h2 className={getSectionTitleStyles(mode)}>Our Team</h2>
        <p className={getParagraphStyles(mode)}>
          We are a small team of designers and developers committed to building beautiful and functional tools. We are constantly iterating, listening to user feedback, and exploring new technologies to bring you the best color experience possible.
        </p>
      </div>

      <div className="text-center py-4 md:py-6">
        <p className={`${getParagraphStyles(mode)} text-base md:text-xl font-bold flex items-center justify-center gap-2 md:gap-3`}>
          Made with <Heart size={20} className={`${
            mode === 'vibrant' ? 'text-red-300 animate-pulse' : 'text-red-500'
          } fill-current`} fill="currentColor" /> by the ColorCraft Team.
        </p>
      </div>
    </div>
  );
}