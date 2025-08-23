import React from 'react';
import { Heart, Github, Linkedin, Mail, Globe, Star, Award } from 'lucide-react';
import { DesignMode } from '../types';

interface FooterProps {
  mode: DesignMode;
  onLinkClick: (page: 'about' | 'privacy' | 'terms' | 'api') => void;
}

export default function Footer({ mode, onLinkClick }: FooterProps) {
  const getFooterStyles = () => {
    switch (mode) {
      case 'minimalist':
        return 'bg-gradient-to-br from-gray-50 via-white to-gray-100 border-t border-gray-200/50 text-gray-700 backdrop-blur-xl';
      case 'vibrant':
        return 'bg-gradient-to-br from-purple-600 via-pink-600 via-red-600 to-orange-500 text-white animate-gradient-xy';
      case 'professional':
        return 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-300 border-t border-slate-700/50';
      default:
        return 'bg-gradient-to-br from-gray-50 via-white to-gray-100 border-t border-gray-200/50 text-gray-700';
    }
  };

  const getLinkStyles = () => {
    const baseStyles = "flex items-center gap-2 px-4 py-2 text-sm rounded-2xl transition-all duration-500 font-semibold transform-gpu hover:scale-110 hover:-translate-y-1 relative overflow-hidden group";
    
    switch (mode) {
      case 'minimalist':
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-200/50`;
      case 'vibrant':
        return `${baseStyles} text-white/90 hover:text-white hover:bg-white/20 shadow-2xl hover:shadow-3xl backdrop-blur-md border border-white/30`;
      case 'professional':
        return `${baseStyles} text-gray-300 hover:text-white hover:bg-white/10 shadow-lg hover:shadow-xl backdrop-blur-md border border-gray-600/50`;
      default:
        return `${baseStyles} text-gray-600 hover:text-gray-900 hover:bg-white/80 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-200/50`;
    }
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/pranith023' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranith-billa-8a9488379/' },
    { icon: Mail, label: 'Contact', href: 'mailto:praneethsai023@gmail.com' },
  ];

  const companyLinks = [
    { label: 'About Us', page: 'about' as const },
    { label: 'Privacy Policy', page: 'privacy' as const },
    { label: 'Terms of Service', page: 'terms' as const },
    { label: 'API Documentation', page: 'api' as const },
  ];

  return (
    <footer className={`${getFooterStyles()} mt-auto transition-all duration-1000 relative overflow-hidden`}>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {mode === 'vibrant' && (
          <>
            <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-purple-600/20 rounded-full animate-blob"></div>
            <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-indigo-600/20 rounded-full animate-blob animation-delay-2000"></div>
          </>
        )}
      </div>

      <div className="max-w-8xl mx-auto px-6 py-12 md:px-8 md:py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl ${
                mode === 'minimalist' 
                  ? 'bg-gray-900' 
                  : mode === 'vibrant'
                  ? 'bg-white/20 backdrop-blur-md'
                  : 'bg-indigo-600'
              }`}>
                <Globe className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h3 className={`text-xl md:text-3xl font-black ${
                  mode === 'minimalist' 
                    ? 'text-gray-900' 
                    : mode === 'vibrant'
                    ? 'text-white'
                    : 'text-white'
                }`}>
                  ColorCraft Pro
                </h3>
                <p className={`text-sm md:text-lg font-medium ${
                  mode === 'minimalist' 
                    ? 'text-gray-600' 
                    : mode === 'vibrant'
                    ? 'text-white/80'
                    : 'text-gray-400'
                }`}>
                  Professional Color Solutions
                </p>
              </div>
            </div>
            
            <p className={`text-sm md:text-lg leading-relaxed mb-4 md:mb-6 ${
              mode === 'minimalist' 
                ? 'text-gray-600' 
                : mode === 'vibrant'
                ? 'text-white/90'
                : 'text-gray-400'
            }`}>
              Trusted by designers worldwide, ColorCraft Pro delivers enterprise-grade color palette generation 
              with advanced algorithms and intuitive interfaces. Create stunning color combinations that elevate your designs.
            </p>

            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                <span className={`font-bold text-sm md:text-base ${
                  mode === 'minimalist' 
                    ? 'text-gray-900' 
                    : mode === 'vibrant'
                    ? 'text-white'
                    : 'text-white'
                }`}>
                  4.9/5 Rating
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                <span className={`font-bold text-sm md:text-base ${
                  mode === 'minimalist' 
                    ? 'text-gray-900' 
                    : mode === 'vibrant'
                    ? 'text-white'
                    : 'text-white'
                }`}>
                  Industry Leader
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-lg md:text-xl font-bold mb-4 md:mb-6 ${
              mode === 'minimalist' 
                ? 'text-gray-900' 
                : mode === 'vibrant'
                ? 'text-white'
                : 'text-white'
            }`}>
              Quick Links
            </h4>
            <ul className="space-y-2 md:space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => onLinkClick(link.page)}
                    className={`text-sm md:text-lg font-medium transition-all duration-300 hover:translate-x-2 ${
                      mode === 'minimalist' 
                        ? 'text-gray-600 hover:text-gray-900' 
                        : mode === 'vibrant'
                        ? 'text-white/80 hover:text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className={`text-lg md:text-xl font-bold mb-4 md:mb-6 ${
              mode === 'minimalist' 
                ? 'text-gray-900' 
                : mode === 'vibrant'
                ? 'text-white'
                : 'text-white'
            }`}>
              Connect With Us
            </h4>
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={getLinkStyles()}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <Icon size={16} className="relative z-10" />
                    <span className="relative z-10">{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`border-t ${
          mode === 'minimalist' 
            ? 'border-gray-200' 
            : mode === 'vibrant'
            ? 'border-white/20'
            : 'border-gray-700'
        } pt-6 md:pt-8`}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 md:gap-6">
            <div className="flex items-center gap-3">
              <span className={`text-sm md:text-lg ${
                mode === 'minimalist' 
                  ? 'text-gray-600' 
                  : mode === 'vibrant'
                  ? 'text-white/90'
                  : 'text-gray-400'
              }`}>
                Designed with
              </span>
            <Heart 
                size={16} 
                className={`${
                  mode === 'vibrant' ? 'text-red-300 animate-pulse' : 'text-red-500'
                } fill-current`} 
              fill="currentColor" 
            />
              <span className={`text-sm md:text-lg font-bold ${
                mode === 'minimalist' 
                  ? 'text-gray-900' 
                  : mode === 'vibrant'
                  ? 'text-white'
                  : 'text-white'
              }`}>
                Pranith
              </span>
          </div>

            {mode === 'vibrant' && (
              <div className="text-center lg:text-left">
                <p className="text-base md:text-2xl font-black animate-bounce bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  🎨 Keep Creating Amazing Things! 🚀
              </p>
              </div>
            )}

            <div className={`text-sm md:text-lg ${
              mode === 'minimalist' 
                ? 'text-gray-600' 
                : mode === 'vibrant'
                ? 'text-white/80'
                : 'text-gray-400'
            }`}>
              © 2025 ColorFlow Studio. All rights reserved.
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${
        mode === 'minimalist' 
          ? 'bg-gradient-to-r from-gray-300 via-gray-600 to-gray-300' 
          : mode === 'vibrant'
          ? 'bg-gradient-to-r from-pink-500 via-purple-600 via-indigo-600 to-cyan-500 animate-gradient-x'
          : 'bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-500'
      }`}></div>
    </footer>
  );
}