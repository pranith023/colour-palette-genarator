import React from 'react';
import { Palette, Sparkles, Briefcase, Crown, Zap, Shield } from 'lucide-react';
import { DesignMode } from '../types';
import FloatingElements from './FloatingElements';

interface HeaderProps {
  currentMode: DesignMode;
  onModeChange: (mode: DesignMode) => void;
}

export default function Header({ currentMode, onModeChange }: HeaderProps) {
  const modes = [
    { id: 'minimalist' as DesignMode, name: 'Minimalist', icon: Palette, description: 'Clean & Elegant' },
    { id: 'vibrant' as DesignMode, name: 'Vibrant', icon: Sparkles, description: 'Bold & Playful' },
    { id: 'professional' as DesignMode, name: 'Professional', icon: Briefcase, description: 'Sophisticated & Advanced' },
  ];

  const getHeaderStyles = () => {
    switch (currentMode) {
      case 'minimalist':
        return 'bg-gradient-to-br from-white via-gray-50 to-gray-100 border-b border-gray-200/50 backdrop-blur-xl';
      case 'vibrant':
        return 'bg-gradient-to-br from-pink-500 via-purple-600 via-indigo-600 to-cyan-500 animate-gradient-xy';
      case 'professional':
        return 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50';
      default:
        return 'bg-gradient-to-br from-white via-gray-50 to-gray-100 border-b border-gray-200/50';
    }
  };

  const getTitleStyles = () => {
    switch (currentMode) {
      case 'minimalist':
        return 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent';
      case 'vibrant':
        return 'text-white drop-shadow-2xl';
      case 'professional':
        return 'bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent';
      default:
        return 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent';
    }
  };

  const getTabStyles = (mode: DesignMode, isActive: boolean) => {
    const baseStyles = "flex flex-col items-center gap-2 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl transition-all duration-500 font-bold transform-gpu relative overflow-hidden group";
    
    if (isActive) {
      switch (currentMode) {
        case 'minimalist':
          return `${baseStyles} bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-2xl scale-105 sm:scale-110 -translate-y-1 sm:-translate-y-2`;
        case 'vibrant':
          return `${baseStyles} bg-white/30 text-white backdrop-blur-xl shadow-2xl scale-105 sm:scale-110 -translate-y-1 sm:-translate-y-2 border-2 border-white/50`;
        case 'professional':
          return `${baseStyles} bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl scale-105 sm:scale-110 -translate-y-1 sm:-translate-y-2 border border-indigo-400/50`;
        default:
          return `${baseStyles} bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-2xl scale-105 sm:scale-110 -translate-y-1 sm:-translate-y-2`;
      }
    }
    
    switch (currentMode) {
      case 'minimalist':
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-xl hover:scale-105 hover:-translate-y-1 backdrop-blur-sm border border-gray-200/50`;
      case 'vibrant':
        return `${baseStyles} text-white/80 hover:text-white hover:bg-white/20 hover:shadow-xl hover:scale-105 hover:-translate-y-1 backdrop-blur-md border border-white/20`;
      case 'professional':
        return `${baseStyles} text-gray-300 hover:text-white hover:bg-white/10 hover:shadow-xl hover:scale-105 hover:-translate-y-1 backdrop-blur-md border border-gray-600/50`;
      default:
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-xl hover:scale-105 hover:-translate-y-1 backdrop-blur-sm border border-gray-200/50`;
    }
  };

  const getSubtitleStyles = () => {
    switch (currentMode) {
      case 'minimalist':
        return 'text-gray-600';
      case 'vibrant':
        return 'text-white/90 drop-shadow-lg';
      case 'professional':
        return 'text-gray-300';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <header className={`${getHeaderStyles()} transition-all duration-1000 relative overflow-hidden`}>
      {currentMode === 'vibrant' && <FloatingElements />}
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {currentMode === 'minimalist' && (
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-gray-200/30 to-transparent rounded-full -translate-x-48 -translate-y-48 animate-pulse-slow"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tl from-gray-300/20 to-transparent rounded-full translate-x-48 translate-y-48 animate-pulse-slow animation-delay-3000"></div>
          </>
        )}
        {currentMode === 'professional' && (
          <>
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full translate-x-48 -translate-y-48 animate-pulse-slow"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full -translate-x-48 translate-y-48 animate-pulse-slow animation-delay-4000"></div>
          </>
        )}
      </div>

      <div className="max-w-8xl mx-auto px-6 py-8 md:px-8 md:py-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-2">
              {currentMode === 'minimalist' && <Crown className="w-10 h-10 md:w-12 md:h-12 text-gray-800" />}
              {currentMode === 'vibrant' && <Zap className="w-10 h-10 md:w-12 md:h-12 text-yellow-300 animate-pulse" />}
              {currentMode === 'professional' && <Shield className="w-10 h-10 md:w-12 md:h-12 text-indigo-400" />}
              
              <h1 className={`text-5xl lg:text-7xl font-black ${getTitleStyles()} transition-all duration-1000 tracking-tight`}>
                ColorFlow Studio
            </h1>
            </div>
            
            <p className={`text-xl lg:text-3xl font-bold ${getSubtitleStyles()} transition-all duration-1000 mb-2`}>
              Professional Color Palette Generator
            </p>
            
            <p className={`text-sm md:text-lg ${getSubtitleStyles()} transition-all duration-1000 opacity-80`}>
              {currentMode === 'minimalist' && 'Clean, elegant, and sophisticated color palettes for modern design'}
              {currentMode === 'vibrant' && 'Bold, playful, and dynamic color combinations that spark creativity'}
              {currentMode === 'professional' && 'Enterprise-grade color tools for professional designers and agencies'}
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {modes.map((modeData) => {
              const { id, name, icon: Icon, description } = modeData;
              return (
              <button
                key={id}
                onClick={() => onModeChange(id)}
                className={getTabStyles(id, currentMode === id)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Icon size={24} className="relative z-10" />
                <div className="relative z-10 text-center">
                  <div className="text-lg font-bold">{name}</div>
                  <div className="text-xs opacity-80 font-medium">{description}</div>
                </div>
              </button>
              );
            })}
          </nav>
        </div>
      </div>
      
      {/* Bottom gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${
        currentMode === 'minimalist' 
          ? 'bg-gradient-to-r from-gray-300 via-gray-600 to-gray-300' 
          : currentMode === 'vibrant'
          ? 'bg-gradient-to-r from-pink-500 via-purple-600 via-indigo-600 to-cyan-500 animate-gradient-x'
          : 'bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-500'
      }`}></div>
    </header>
  );
}