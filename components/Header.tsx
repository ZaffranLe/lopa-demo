'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">LOPA</span>
            {/* Cropping container for the square logo */}
            <div className="h-12 w-48 overflow-hidden flex items-center">
               <img 
                 className="w-full max-w-none transform scale-100" 
                 src="/images/lopa-logo.png" 
                 alt="LOPA" 
               />
            </div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-12">
          <Link href="/" className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-600 transition">
            Shop All
          </Link>
          <Link href="#" className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-600 transition">
            New Arrivals
          </Link>
          <Link href="#" className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-600 transition">
            Collections
          </Link>
          <Link href="#" className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-600 transition">
            About Us
          </Link>
        </div>

        {/* Right Icons */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-6 items-center">
          <button className="text-gray-500 hover:text-gray-900 transition">
            <Search size={20} />
          </button>
          <button className="text-gray-500 hover:text-gray-900 transition">
            <User size={20} />
          </button>
          <Link href="/cart" className="text-gray-900 hover:text-gray-600 transition relative">
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] font-medium text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile Menu (Simple overlay for now) */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-6 flex flex-col gap-4">
          <Link href="/" className="text-base font-semibold text-gray-900 py-2">Shop All</Link>
          <Link href="#" className="text-base font-semibold text-gray-900 py-2">New Arrivals</Link>
          <Link href="#" className="text-base font-semibold text-gray-900 py-2">Collections</Link>
          <Link href="#" className="text-base font-semibold text-gray-900 py-2">About Us</Link>
        </div>
      )}
    </header>
  );
}
