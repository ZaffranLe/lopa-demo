'use client';
import React, { useState } from 'react';
import { Download, RefreshCcw } from 'lucide-react';

// Define the Gem Colors
const GEM_COLORS = [
  { name: 'Ruby', hex: '#E0115F', class: 'bg-red-600' },
  { name: 'Sapphire', hex: '#0F52BA', class: 'bg-blue-700' },
  { name: 'Emerald', hex: '#50C878', class: 'bg-green-500' },
  { name: 'Amethyst', hex: '#9966CC', class: 'bg-purple-500' },
  { name: 'Citrine', hex: '#E4D00A', class: 'bg-yellow-400' },
  { name: 'Onyx', hex: '#353839', class: 'bg-gray-800' },
];

import { useCart } from '@/context/CartContext';

export default function RingConfigurator() {
  const [selectedColor, setSelectedColor] = useState(GEM_COLORS[0]);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: 101, // Mock ID for Simple Ring
      name: 'Custom Gem Ring',
      price: 299.99,
      image: '/images/ring.jpg',
      quantity: 1,
      options: {
        gemColor: selectedColor.name,
      }
    });
    alert('Added to cart!');
  };

  return (
    <div className="flex flex-col md:flex-row gap-12 items-center justify-center p-8 bg-gray-50 rounded-2xl shadow-sm border border-gray-100 max-w-5xl mx-auto my-10">
      
      {/* --- LEFT: The Image Viewer --- */}
      <div className="relative w-full max-w-[400px] aspect-square shadow-2xl rounded-xl overflow-hidden bg-white ring-1 ring-gray-200 grid grid-cols-1 grid-rows-1">
        
        {/* Layer 1: Base Image (The Ring) */}
        <div 
          className="col-start-1 row-start-1 w-full h-full z-10"
          style={{
            backgroundImage: 'url(/images/ring.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
          role="img" 
          aria-label="Ring Base"
        />

        {/* Layer 2: Color Overlay (The Magic) */}
        <div 
          className="col-start-1 row-start-1 w-full h-full z-20 pointer-events-none transition-colors duration-300 ease-in-out"
          style={{
            backgroundColor: selectedColor.hex,
            mixBlendMode: 'color', // Tries to keep the texture while changing color
            maskImage: 'url(/images/ring-mask.svg)',
            WebkitMaskImage: 'url(/images/ring-mask.svg)',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            maskSize: 'cover',
            WebkitMaskSize: 'cover'
          }}
        />

        {/* Layer 3: Reflection Restore (Optional) */}
        {/* Adds the white sparkles back on top if 'color' mode makes them too dull */}
        <div 
          className="col-start-1 row-start-1 w-full h-full z-30 pointer-events-none"
          style={{
             backgroundImage: 'url(/images/ring.jpg)',
             mixBlendMode: 'lighten', 
             maskImage: 'url(/images/ring-mask.svg)',
             WebkitMaskImage: 'url(/images/ring-mask.svg)',
             maskPosition: 'center',
             WebkitMaskPosition: 'center',
             maskSize: 'cover',
             opacity: 0.3 // Adjust this: 0.0 = Flat color, 1.0 = Very shiny
          }}
        />
      </div>

      {/* --- RIGHT: The Controls --- */}
      <div className="flex flex-col gap-6 w-full max-w-xs">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900">Custom Gem Ring</h2>
          <p className="text-gray-500 mt-1">Select a gemstone to visualize your perfect ring.</p>
          <p className="text-xl font-medium text-gray-900 mt-2">$299.99</p>
        </div>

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
