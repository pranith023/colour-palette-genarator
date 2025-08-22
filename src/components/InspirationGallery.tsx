import React from 'react';
import { inspirationPalettes } from '../data/inspirationPalettes';
import { copyToClipboard } from '../utils/colorUtils';

export default function InspirationGallery() {
  const handlePaletteCopy = async (colors: string[]) => {
    const paletteString = colors.join(', ');
    await copyToClipboard(paletteString);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-8 px-4 md:px-0">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-4">Design Inspiration</h2>
        <p className="text-sm md:text-lg text-gray-600">
          Curated palettes from professional design portfolios and art pieces
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {inspirationPalettes.map((palette) => (
          <div
            key={palette.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handlePaletteCopy(palette.colors)}
          >
            {/* Color Strip */}
            <div className="h-24 md:h-32 flex">
              {palette.colors.map((color, index) => (
                <div
                  key={index}
                  className="flex-1 relative group"
                  style={{ backgroundColor: color }}
                >
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              ))}
            </div>

            {/* Palette Info */}
            <div className="p-4 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1 md:mb-2">{palette.name}</h3>
              <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-3">{palette.description}</p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <span className="text-xs md:text-sm text-gray-500">Source: {palette.source}</span>
                <span className="text-xs text-gray-400 mt-1 sm:mt-0">Click to copy palette</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}