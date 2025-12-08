'use client';
import React, { useState } from 'react';
import { Download, RefreshCcw } from 'lucide-react';
import { useCart } from '@/context/CartContext';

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
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);
  const [selectedColor, setSelectedColor] = useState(GEM_COLORS[0]);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: 202, // Mock ID for Pro Custom Ring
      name: 'Pro Custom Ring',
      price: 1599.00,
      image: '/images/ring-silver.png', // Base image
      quantity: 1,
      options: {
        material: selectedMaterial.name,
        gemColor: selectedColor.name,
      }
    });
    alert('Added to cart!');
  };

  return (
    <div className="flex flex-col md:flex-row gap-12 items-center justify-center p-8 bg-gray-50 rounded-2xl shadow-sm border border-gray-100 max-w-5xl mx-auto my-10">
      
      {/* --- LEFT: The Image Viewer (Keep existing code) --- */}
      <div className="relative w-full max-w-[400px] aspect-square shadow-2xl rounded-xl overflow-hidden bg-white ring-1 ring-gray-200 grid grid-cols-1 grid-rows-1">
        
        {/* Layer 1: Base Image (The Ring Body) */}
        <div
          className="col-start-1 row-start-1 w-full h-full z-10"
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
            mixBlendMode: 'color', // Tries to keep texture
            maskImage: 'url(/images/ring-silver-mask.svg)', 
            WebkitMaskImage: 'url(/images/ring-silver-mask.svg)',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            maskSize: 'cover',
            WebkitMaskSize: 'cover'
          }}
        />
        
        {/* Layer 3: Reflection/Shine Restore (Optional) */}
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
             WebkitMaskSize: 'cover',
             opacity: 0.4 
          }}
        />
      </div>

      {/* --- RIGHT: The Controls --- */}
      <div className="flex flex-col gap-6 w-full max-w-xs">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">Pro Custom Ring</h2>
          <p className="text-gray-500 mt-1">Configure material and gemstone.</p>
          <p className="text-xl font-medium text-gray-900 mt-2">$1,599.00</p>
        </div>

        {/* Material Selector */}
        <div>
           <label className="text-sm font-medium text-gray-900">Ring Material</label>
           <div className="mt-3 flex gap-3">
              {MATERIALS.map((material) => (
                <button
                  key={material.name}
                  onClick={() => setSelectedMaterial(material)}
                  className={`
                    flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-all
                    ${selectedMaterial.name === material.name
                      ? 'border-gray-900 bg-gray-900 text-white shadow-md'
                      : 'border-gray-200 text-gray-700 hover:border-gray-400'}
                  `}
                >
                  {material.name}
                </button>
              ))}
           </div>
        </div>

        {/* Gemstone Selector */}
        <div>
          <label className="text-sm font-medium text-gray-900">Gemstone Color</label>
          <div className="mt-3 flex flex-wrap gap-3">
            {GEM_COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                className={`
                  w-10 h-10 rounded-full border-2 focus:outline-none transition-all duration-200
                  ${selectedColor.name === color.name 
                    ? 'border-gray-900 scale-110 shadow-md' 
                    : 'border-transparent hover:scale-105 hover:shadow-sm'}
                `}
                aria-label={`Select ${color.name}`}
              >
                <span className={`block w-full h-full rounded-full ${color.class}`} style={{ backgroundColor: color.class ? undefined : color.hex }} />
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-gray-500 font-medium">{selectedColor.name}</p>
        </div>

        <div className="pt-6 border-t border-gray-100 flex gap-3">
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            Add to Bag
          </button>
          
          <button className="p-3 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition" aria-label="Reset">
             <RefreshCcw size={20} />
          </button>
        </div>

      </div>
    </div>
  );
}
