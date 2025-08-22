import React, { useState } from 'react';
import { Copy, Check, Sparkles, Zap } from 'lucide-react';
import { Color, DesignMode } from '../types';
import { copyToClipboard } from '../utils/colorUtils';
import LoadingSpinner from './LoadingSpinner';

interface ColorCardProps {
  color: Color;
  mode: DesignMode;
  index: number;
  onColorSelect?: (color: Color) => void;
}

export default function ColorCard({ color, mode, index, onColorSelect }: ColorCardProps) {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleCopy = async () => {
    setIsAnimating(true);
    const success = await copyToClipboard(color.hex);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handleClick = () => {
    handleCopy();
    onColorSelect?.(color);
  };

  const getCardStyles = () => {
    const baseStyles = "group relative overflow-hidden cursor-pointer transition-all duration-500 transform-gpu";
    
    switch (mode) {
      case 'minimalist':
        return `${baseStyles} rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105 backdrop-blur-sm border border-white/20`;
      case 'vibrant':
        return `${baseStyles} rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-110 hover:rotate-2 hover:-translate-y-3 border-4 border-white/30`;
      case 'professional':
        return `${baseStyles} rounded-xl border border-gray-300/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-102 backdrop-blur-md bg-white/10`;
      default:
        return baseStyles;
    }
  };

  const getTextColor = () => {
    const { l } = color.hsl;
    return l > 50 ? 'text-gray-900' : 'text-white';
  };

  const animationDelay = `${index * 0.15}s`;

  return (
    <div
      className={`${getCardStyles()} animate-fade-in-up ${isAnimating ? 'animate-pulse-glow' : ''}`}
      style={{ 
        backgroundColor: color.hex,
        animationDelay,
        minHeight: mode === 'professional' ? '220px' : mode === 'vibrant' ? '200px' : '180px',
        boxShadow: isHovered ? `0 25px 50px -12px ${color.hex}40` : undefined
      }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Color Display Area */}
      <div className="h-40 relative overflow-hidden">
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-white/10"></div>
        {mode === 'vibrant' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent animate-shimmer"></div>
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-2 left-2 w-4 h-4 bg-white/30 rounded-full animate-ping"></div>
              <div className="absolute bottom-2 right-2 w-3 h-3 bg-white/20 rounded-full animate-bounce"></div>
            </div>
          </>
        )}
        
        {/* Floating Icons */}
        {mode === 'vibrant' && isHovered && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white/60 animate-spin-slow" />
          </div>
        )}
        
        {/* Copy Button */}
        <button
          className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 transform ${
            mode === 'vibrant'
              ? 'bg-white/20 backdrop-blur-md hover:bg-white/40 hover:scale-110'
              : mode === 'professional'
              ? 'bg-black/20 backdrop-blur-md hover:bg-black/30 hover:scale-110'
              : 'bg-white/30 backdrop-blur-md hover:bg-white/50 hover:scale-110'
          } opacity-0 group-hover:opacity-100 hover:rotate-12`}
          onClick={(e) => {
            e.stopPropagation();
            handleCopy();
          }}
        >
          {copied ? (
            <Check size={18} className={`${getTextColor()} animate-bounce`} />
          ) : isAnimating ? (
            <LoadingSpinner size="sm" variant="white" />
          ) : (
            <Copy size={18} className={getTextColor()} />
          )}
        </button>

        {/* Magic Wand for Vibrant Mode */}
        {mode === 'vibrant' && (
          <button
            className="absolute top-4 left-4 p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 hover:rotate-12"
            onClick={(e) => {
              e.stopPropagation();
              onColorSelect?.(color);
            }}
          >
            <Zap size={18} className={`${getTextColor()} animate-pulse`} />
          </button>
        )}

        {/* Copied Feedback */}
        {copied && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="text-center">
              <Check size={32} className="text-white mx-auto mb-2 animate-bounce" />
              <span className="text-white font-bold text-lg animate-pulse">Copied!</span>
            </div>
          </div>
        )}
      </div>

      {/* Color Information */}
      <div className={`p-4 ${
        mode === 'professional' 
          ? 'bg-white/95 backdrop-blur-md' 
          : mode === 'vibrant'
          ? 'bg-white/90 backdrop-blur-lg'
          : 'bg-white/95 backdrop-blur-sm'
      } transition-all duration-300`}>
        <div className="flex flex-col space-y-1">
          <span className="font-mono text-base font-bold text-gray-900 tracking-wider">
            {color.hex.toUpperCase()}
          </span>
          {(mode === 'professional' || mode === 'vibrant') && (
            <>
              <span className="text-sm text-gray-600 font-medium">
                RGB({color.rgb.r}, {color.rgb.g}, {color.rgb.b})
              </span>
              <span className="text-sm text-gray-600 font-medium">
                HSL({Math.round(color.hsl.h)}, {Math.round(color.hsl.s)}%, {Math.round(color.hsl.l)}%)
              </span>
            </>
          )}
          {mode === 'vibrant' && (
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 h-1 bg-gradient-to-r from-pink-400 to-purple-600 rounded-full animate-pulse"></div>
              <Sparkles size={12} className="text-purple-500 animate-spin-slow" />
            </div>
          )}
        </div>
      </div>

      {/* Hover Glow Effect */}
      {isHovered && (
        <div 
          className="absolute inset-0 rounded-2xl opacity-50 blur-xl -z-10 transition-all duration-300"
          style={{ backgroundColor: color.hex }}
        ></div>
      )}
    </div>
  );
}