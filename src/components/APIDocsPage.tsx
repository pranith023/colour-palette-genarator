import React from 'react';
import { DesignMode } from '../types';
import { Code } from 'lucide-react';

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

// Add the missing function here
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

const getCodeBlockStyles = (mode: DesignMode) => {
  switch (mode) {
    case 'minimalist':
      return 'bg-gray-100 rounded-lg p-4 md:p-6 font-mono text-gray-800 border border-gray-300 overflow-x-auto';
    case 'vibrant':
      return 'bg-black/40 rounded-lg p-4 md:p-6 font-mono text-white/90 border border-white/20 overflow-x-auto';
    case 'professional':
      return 'bg-black/30 rounded-lg p-4 md:p-6 font-mono text-gray-100 border border-gray-600 overflow-x-auto';
    default:
      return 'bg-gray-100 rounded-lg p-4 md:p-6 font-mono text-gray-800 border border-gray-300 overflow-x-auto';
  }
};

export default function APIDocsPage({ mode }: ContentPageProps) {
  const codeSnippet = `
// Example API Endpoint
GET /api/v1/palettes/generate
  
// Request Body
{
  "baseColor": "#6366F1",
  "type": "analogous",
  "count": 5
}
  
// Response
{
  "palette": [
    { "hex": "#6366F1", "name": "Indigo" },
    { "hex": "#63F1E7", "name": "Cyan" },
    { "hex": "#E763F1", "name": "Pink" },
    { "hex": "#F1636A", "name": "Red" },
    { "hex": "#F1E763", "name": "Yellow" }
  ]
}
`;

  return (
    <div className={`max-w-4xl mx-auto space-y-8 md:space-y-12 animate-fade-in-up px-4 md:px-0`}>
      <div className="text-center">
        <div className="flex justify-center items-center gap-2 md:gap-4 mb-2 md:mb-4">
          <Code className={`w-8 h-8 md:w-12 md:h-12 ${
            mode === 'minimalist' ? 'text-gray-800' : mode === 'vibrant' ? 'text-white drop-shadow-lg' : 'text-indigo-400'
          }`} />
          <h1 className={getTitleStyles(mode)}>API Documentation</h1>
        </div>
        <p className={getSubtitleStyles(mode)}>
          Integrate our powerful color generation engine into your applications.
        </p>
      </div>

      <div className={getContainerStyles(mode)}>
        <h2 className={getSectionTitleStyles(mode)}>Getting Started</h2>
        <p className={`${getParagraphStyles(mode)} mb-4 md:mb-6`}>
          Our API is designed to be simple and easy to use. Follow the examples below to get started with generating color palettes programmatically.
        </p>
        
        <h2 className={getSectionTitleStyles(mode)}>Generate Palette Endpoint</h2>
        <p className={`${getParagraphStyles(mode)} mb-2 md:mb-4`}>
          Use the `POST /api/v1/palettes/generate` endpoint to create a new color palette based on a base color, type, and count.
        </p>
        
        <div className={getCodeBlockStyles(mode)}>
          <pre>{codeSnippet}</pre>
        </div>
      </div>
    </div>
  );
}