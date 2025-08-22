import React, { useState, useCallback } from 'react';
import { Shuffle, Palette as PaletteIcon, Settings, Wand2, Sparkles, Zap, RefreshCw, Download, Share2 } from 'lucide-react';
import { Color, PaletteType, DesignMode } from '../types';
import { generatePalette, createColor } from '../utils/colorUtils';
import ColorCard from './ColorCard';
import { useShakeDetection } from '../hooks/useShakeDetection';
import LoadingSpinner from './LoadingSpinner';
import ParticleSystem from './ParticleSystem';

interface PaletteGeneratorProps {
  mode: DesignMode;
}

export default function PaletteGenerator({ mode }: PaletteGeneratorProps) {
  const [colors, setColors] = useState<Color[]>([]);
  const [paletteType, setPaletteType] = useState<PaletteType>('random');
  const [baseColor, setBaseColor] = useState('#6366F1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [showParticles, setShowParticles] = useState(false);
  const [saturation, setSaturation] = useState(70);
  const [brightness, setBrightness] = useState(50);
  const [colorCount, setColorCount] = useState(5);

  const isShaking = useShakeDetection();

  const generateNewPalette = useCallback(() => {
    setIsGenerating(true);
    setShowParticles(true);
    setTimeout(() => {
      const newColors = generatePalette(baseColor, paletteType, colorCount);
      setColors(newColors);
      setIsGenerating(false);
      setTimeout(() => setShowParticles(false), 1000);
    }, mode === 'vibrant' ? 800 : mode === 'professional' ? 600 : 400);
  }, [baseColor, paletteType, mode, colorCount]);

  React.useEffect(() => {
    generateNewPalette();
  }, [generateNewPalette]);

  React.useEffect(() => {
    if (isShaking && mode === 'vibrant') {
      generateNewPalette();
    }
  }, [isShaking, mode, generateNewPalette]);

  const handleColorSelect = (color: Color) => {
    setSelectedColor(color);
    setBaseColor(color.hex);
  };

  const exportPalette = () => {
    const paletteData = {
      colors: colors.map(c => c.hex),
      type: paletteType,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(paletteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `palette-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sharePalette = async () => {
    const paletteString = colors.map(c => c.hex).join(', ');
    if (navigator.share) {
      await navigator.share({
        title: 'Color Palette',
        text: `Check out this color palette: ${paletteString}`,
      });
    } else {
      await navigator.clipboard.writeText(paletteString);
    }
  };

  const getButtonStyles = () => {
    const baseStyles = "flex items-center justify-center gap-2 md:gap-3 font-bold transition-all duration-500 disabled:opacity-50 transform-gpu relative overflow-hidden text-sm md:text-xl px-6 py-3";
    
    switch (mode) {
      case 'minimalist':
        return `${baseStyles} bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl hover:from-gray-800 hover:to-gray-700 shadow-xl hover:shadow-2xl hover:scale-105 hover:-translate-y-1`;
      case 'vibrant':
        return `${baseStyles} px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white rounded-full hover:from-pink-600 hover:via-purple-700 hover:to-indigo-700 shadow-2xl hover:shadow-3xl hover:scale-110 hover:-translate-y-2 animate-gradient-x`;
      case 'professional':
        return `${baseStyles} bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl border border-indigo-500/50 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm`;
      default:
        return baseStyles;
    }
  };

  const getSecondaryButtonStyles = () => {
    const baseStyles = "flex items-center gap-2 font-medium transition-all duration-300 disabled:opacity-50 text-xs px-4 py-2 sm:text-sm sm:px-6 sm:py-3";
    
    switch (mode) {
      case 'minimalist':
        return `${baseStyles} bg-white text-gray-700 rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm hover:shadow-md hover:scale-105`;
      case 'vibrant':
        return `${baseStyles} bg-white/20 backdrop-blur-md text-gray-900 rounded-2xl border border-white/30 hover:bg-white/30 hover:scale-105 shadow-lg`;
      case 'professional':
        return `${baseStyles} bg-white/10 backdrop-blur-md text-gray-900 rounded-lg border border-white/20 hover:bg-white/20 hover:scale-105`;
      default:
        return baseStyles;
    }
  };

  const getContainerStyles = () => {
    switch (mode) {
      case 'minimalist':
        return "max-w-7xl mx-auto space-y-8 lg:space-y-12";
      case 'vibrant':
        return "max-w-8xl mx-auto space-y-10 lg:space-y-16";
      case 'professional':
        return "max-w-7xl mx-auto space-y-8 lg:space-y-10";
      default:
        return "max-w-7xl mx-auto space-y-8 lg:space-y-12";
    }
  };

  return (
    <>
      <ParticleSystem isActive={showParticles} colors={colors.map(c => c.hex)} />
      
      <div className={getContainerStyles()}>
        {/* Hero Section */}
        {mode === 'vibrant' && (
          <div className="text-center py-6 md:py-12">
            <div className="relative inline-block">
              <h2 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x">
                Create Magic
              </h2>
              <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4">
                <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 animate-spin-slow" />
              </div>
            </div>
            <p className="text-base md:text-2xl text-gray-700 mt-2 md:mt-4 font-medium">
              Generate stunning color palettes with a touch of magic ✨
            </p>
          </div>
        )}

      {/* Controls */}
        <div className={`${
          mode === 'professional' 
            ? 'bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8' 
            : mode === 'vibrant'
            ? 'bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 md:p-10'
            : 'bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 md:p-8'
        } shadow-2xl`}>
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center flex-1 w-full lg:w-auto">
              <div className="flex gap-4 items-center">
                <label className={`text-sm md:text-lg font-bold ${
                  mode === 'professional' || mode === 'vibrant' ? 'text-black' : 'text-gray-800'
                }`}>
                  Base Color:
                </label>
            <input
              type="color"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
                  className="w-12 h-12 md:w-16 md:h-16 rounded-2xl border-4 border-white/50 cursor-pointer shadow-lg hover:scale-110 transition-transform duration-300"
            />
          </div>

              <div className="flex gap-4 items-center">
                <label className={`text-sm md:text-lg font-bold ${
                  mode === 'professional' || mode === 'vibrant' ? 'text-black' : 'text-gray-800'
                }`}>
                  Palette Type:
                </label>
          <select
            value={paletteType}
            onChange={(e) => setPaletteType(e.target.value as PaletteType)}
                  className="px-4 py-2 md:px-6 md:py-3 border border-gray-300/50 rounded-xl focus:ring-4 focus:ring-indigo-500/50 focus:border-transparent bg-white/90 backdrop-blur-sm font-medium text-sm md:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <option value="random">Random</option>
            <option value="complementary">Complementary</option>
            <option value="analogous">Analogous</option>
            <option value="triadic">Triadic</option>
            <option value="monochromatic">Monochromatic</option>
          </select>
              </div>

              <div className="flex gap-4 items-center">
                <label className={`text-sm md:text-lg font-bold ${
                  mode === 'professional' || mode === 'vibrant' ? 'text-black' : 'text-gray-800'
                }`}>
                  Colors:
                </label>
                <select
                  value={colorCount}
                  onChange={(e) => setColorCount(Number(e.target.value))}
                  className="px-4 py-2 md:px-6 md:py-3 border border-gray-300/50 rounded-xl focus:ring-4 focus:ring-indigo-500/50 focus:border-transparent bg-white/90 backdrop-blur-sm font-medium text-sm md:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <option value={3}>3 Colors</option>
                  <option value={4}>4 Colors</option>
                  <option value={5}>5 Colors</option>
                  <option value={6}>6 Colors</option>
                  <option value={8}>8 Colors</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 w-full lg:w-auto">
              {(mode === 'professional' || mode === 'vibrant') && (
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
                  className={getSecondaryButtonStyles()}
            >
                  <Settings size={16} md:size={20} />
              Advanced
            </button>
          )}

              <button
                onClick={exportPalette}
                className={getSecondaryButtonStyles()}
                disabled={colors.length === 0}
              >
                <Download size={16} md:size={20} />
                Export
              </button>

              <button
                onClick={sharePalette}
                className={getSecondaryButtonStyles()}
                disabled={colors.length === 0}
              >
                <Share2 size={16} md:size={20} />
                Share
              </button>

        <button
          onClick={generateNewPalette}
          disabled={isGenerating}
          className={getButtonStyles()}
        >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer"></div>
          {isGenerating ? (
            <>
                  <LoadingSpinner size="md" variant="white" />
                  <span>Generating Magic...</span>
            </>
          ) : (
            <>
                  {mode === 'vibrant' ? <Wand2 size={24} /> : mode === 'professional' ? <RefreshCw size={24} /> : <PaletteIcon size={24} />}
                  <span>
                    {mode === 'minimalist' ? 'Generate Palette' : mode === 'vibrant' ? '✨ Create Magic!' : 'Generate Professional Palette'}
                  </span>
            </>
          )}
        </button>
            </div>
          </div>
      </div>

      {/* Advanced Controls (Professional Mode) */}
        {(mode === 'professional' || mode === 'vibrant') && showAdvanced && (
          <div className={`p-6 md:p-8 ${
            mode === 'professional' 
              ? 'bg-white/10 backdrop-blur-xl border border-white/20' 
              : 'bg-white/20 backdrop-blur-xl border border-white/30'
          } rounded-2xl shadow-2xl animate-fade-in-up`}>
            <h3 className={`text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-900`}>
              Advanced Controls
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div>
                <label className={`block text-lg font-bold mb-2 md:mb-4 text-gray-900`}>
                  Saturation: {saturation}%
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full h-2 md:h-3 bg-gradient-to-r from-gray-300 to-purple-600 rounded-full appearance-none cursor-pointer slider"
                />
            </div>
            <div>
                <label className={`block text-lg font-bold mb-2 md:mb-4 text-gray-900`}>
                  Brightness: {brightness}%
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full h-2 md:h-3 bg-gradient-to-r from-black to-white rounded-full appearance-none cursor-pointer slider"
                />
            </div>
          </div>
        </div>
      )}

      {/* Shake Instruction (Vibrant Mode) */}
      {mode === 'vibrant' && (
          <div className="text-center py-6 md:py-8">
            <div className="inline-flex items-center gap-2 md:gap-4 px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 backdrop-blur-xl rounded-full border border-white/30 shadow-2xl">
              <Zap className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 animate-pulse" />
              <p className="text-sm md:text-2xl font-bold text-white animate-bounce">
                🎉 Shake your device or click the magic button to generate new colors!
          </p>
              <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-pink-400 animate-spin-slow" />
            </div>
        </div>
      )}

        {/* Selected Color Info */}
        {selectedColor && (
          <div className={`p-6 ${
            mode === 'professional' 
              ? 'bg-white/10 backdrop-blur-xl border border-white/20' 
              : mode === 'vibrant'
              ? 'bg-white/20 backdrop-blur-xl border border-white/30'
              : 'bg-white/80 backdrop-blur-xl border border-gray-200/50'
          } rounded-2xl shadow-2xl animate-fade-in-up`}>
            <h3 className={`text-xl font-bold mb-4 text-gray-900`}>
              Selected Color Details
            </h3>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
              <div 
                className="w-16 h-16 md:w-20 md:h-20 rounded-2xl shadow-lg border-4 border-white/50"
                style={{ backgroundColor: selectedColor.hex }}
              ></div>
              <div className="space-y-1 md:space-y-2">
                <p className={`font-mono text-base md:text-lg font-bold text-gray-900`}>
                  {selectedColor.hex.toUpperCase()}
                </p>
                <p className={`text-xs md:text-sm text-gray-600`}>
                  RGB({selectedColor.rgb.r}, {selectedColor.rgb.g}, {selectedColor.rgb.b})
                </p>
                <p className={`text-xs md:text-sm text-gray-600`}>
                  HSL({Math.round(selectedColor.hsl.h)}, {Math.round(selectedColor.hsl.s)}%, {Math.round(selectedColor.hsl.l)}%)
                </p>
              </div>
            </div>
          </div>
        )}

      {/* Color Palette Display */}
        <div className={`grid gap-4 md:gap-8 ${
          colorCount <= 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' :
          colorCount === 5 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' :
          colorCount === 6 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6' :
          'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8'
      }`}>
        {colors.map((color, index) => (
          <ColorCard
            key={`${color.hex}-${index}`}
            color={color}
            mode={mode}
            index={index}
            onColorSelect={handleColorSelect}
          />
        ))}
      </div>
    </div>
    </>
  );
}