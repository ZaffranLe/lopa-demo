'use client';
import React, { useState } from 'react';
import { Download } from 'lucide-react';

const GEM_COLORS = [
  { name: 'Ruby', hex: '#E0115F', class: 'bg-red-600' },
  { name: 'Sapphire', hex: '#0F52BA', class: 'bg-blue-700' },
  { name: 'Emerald', hex: '#50C878', class: 'bg-green-500' },
  { name: 'Amethyst', hex: '#9966CC', class: 'bg-purple-500' },
  { name: 'Citrine', hex: '#E4D00A', class: 'bg-yellow-400' },
  { name: 'Onyx', hex: '#353839', class: 'bg-gray-800' },
];

const MATERIALS = [
  { name: 'Silver', filter: 'none', class: 'bg-gray-200' },
  { name: 'Gold', filter: 'sepia(1) saturate(4) hue-rotate(5deg) contrast(1.1)', class: 'bg-yellow-200' },
];

export default function AdvancedRingConfigurator() {
  const [selectedColor, setSelectedColor] = useState(GEM_COLORS[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);

  return (
    <div className="flex flex-col md:flex-row gap-12 items-center justify-center p-8 bg-gray-50 rounded-2xl shadow-sm border border-gray-100 max-w-5xl mx-auto my-10">
      
      {/* --- LEFT: The Image Viewer --- */}
      <div className="relative w-full max-w-[400px] aspect-square shadow-2xl rounded-xl overflow-hidden bg-white ring-1 ring-gray-200 grid grid-cols-1 grid-rows-1">
        
        {/* Layer 1: Base Image (The Ring) */}
        {/* We apply the material filter here to turn Silver into Gold */}
        <div 
          className="col-start-1 row-start-1 w-full h-full z-10 transition-all duration-500"
          style={{
            backgroundImage: 'url(/images/ring-silver.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
          role="img" 
          aria-label="Ring Base"
        />

        {/* Layer 1.5: Material Overlay (Gold Tint) */}
        {/* Uses the Cutout Mask to paint ONLY the metal, skipping the gem */}
        {selectedMaterial.name === 'Gold' && (
          <div 
            className="col-start-1 row-start-1 w-full h-full z-15 pointer-events-none"
            style={{
              backgroundColor: '#FFD700', // Gold color
              mixBlendMode: 'color',      // Tint the silver to gold
              opacity: 0.5,               // Adjust for realism
              maskImage: 'url(/images/ring-cutout-mask.svg)',
              WebkitMaskImage: 'url(/images/ring-cutout-mask.svg)',
              maskPosition: 'center',
              WebkitMaskPosition: 'center',
              maskSize: 'cover',
              WebkitMaskSize: 'cover'
            }}
          />
        )}

        {/* Layer 2: Color Overlay (The Magic) */}
        <div 
          className="col-start-1 row-start-1 w-full h-full z-20 pointer-events-none transition-colors duration-300 ease-in-out"
          style={{
            backgroundColor: selectedColor.hex,
            mixBlendMode: 'color', 
            maskImage: 'url(/images/ring-silver-mask.svg)',
            WebkitMaskImage: 'url(/images/ring-silver-mask.svg)',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            maskSize: 'cover',
            WebkitMaskSize: 'cover'
          }}
        />

        {/* Layer 3: Reflection Restore (Optional) */}
        <div 
          className="col-start-1 row-start-1 w-full h-full z-30 pointer-events-none"
          style={{
             backgroundImage: 'url(/images/ring-silver.png)',
             mixBlendMode: 'lighten', 
             maskImage: 'url(/images/ring-silver-mask.svg)',
             WebkitMaskImage: 'url(/images/ring-silver-mask.svg)',
             maskPosition: 'center',
             WebkitMaskPosition: 'center',
             maskSize: 'cover',
             opacity: 0.3
          }}
        />
      </div>

      {/* --- RIGHT: The Controls --- */}
      <div className="flex flex-col gap-8 w-full max-w-xs">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">Pro Custom Ring</h2>
          <p className="text-gray-500 mt-1">Design your perfect ring.</p>
        </div>

        {/* Material Selection */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Material</h3>
          <div className="flex gap-3">
            {MATERIALS.map((material) => (
              <button
                key={material.name}
                onClick={() => setSelectedMaterial(material)}
                className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-all ${
                  selectedMaterial.name === material.name 
                    ? 'border-black bg-gray-900 text-white shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                }`}
              >
                {material.name}
              </button>
            ))}
          </div>
        </div>

        {/* Color Grid */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Gemstone</h3>
          <div className="grid grid-cols-3 gap-4">
            {GEM_COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                className={`
                  group relative flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200
                  ${selectedColor.name === color.name 
                    ? 'border-black bg-gray-100 shadow-md transform scale-105' 
                    : 'border-gray-200 hover:border-gray-400 hover:bg-white'}
                `}
              >
                <span 
                  className={`w-10 h-10 rounded-full shadow-inner border border-black/10 ${color.class}`} 
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-xs font-medium text-gray-700">{color.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-200 w-full" />

        <div className="flex gap-3">
          <button className="flex-1 bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition flex items-center justify-center gap-2">
            Add to Cart — $1,599
          </button>
          <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600">
            <Download size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
