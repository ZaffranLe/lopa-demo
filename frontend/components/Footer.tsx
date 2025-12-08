import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-lopa-900 text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            {/* Cropping container for the square logo */}
            <div className="h-20 w-80 overflow-hidden flex items-center bg-white rounded-lg p-2">
               <img 
                 className="w-full max-w-none transform scale-100" 
                 src="/images/lopa-logo.png" 
                 alt="LOPA" 
               />
            </div>
            <p className="text-sm leading-6 text-gray-300">
              Crafting timeless jewelry for modern elegance. <br/>
              Sustainably sourced, ethically made.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Instagram</span>
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <Twitter size={20} />
              </a>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Shop</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Rings</Link></li>
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Necklaces</Link></li>
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Earrings</Link></li>
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">New Arrivals</Link></li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">About Us</Link></li>
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Sustainability</Link></li>
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Press</Link></li>
                  <li><Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Careers</Link></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
               <div>
                  <h3 className="text-sm font-semibold leading-6 text-white">Subscribe to our newsletter</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    The latest news, articles, and resources, sent to your inbox weekly.
                  </p>
                  <form className="mt-6 sm:flex sm:max-w-md">
                    <label htmlFor="email-address" className="sr-only">Email address</label>
                    <input type="email" name="email-address" id="email-address" autoComplete="email" required className="w-full min-w-0 appearance-none rounded-md border-0 bg-white/5 px-3 py-1.5 text-base text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:w-64 sm:text-sm sm:leading-6 xl:w-full" placeholder="Enter your email" />
                    <div className="mt-4 sm:ml-4 sm:mt-0 sm:flex-shrink-0">
                      <button type="submit" className="flex w-full items-center justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Subscribe</button>
                    </div>
                  </form>
               </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-gray-400">&copy; 2025 LOPA Jewelry, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
