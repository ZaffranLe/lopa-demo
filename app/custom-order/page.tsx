'use client';
import React, { useState } from 'react';

export default function CustomOrderPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-green-100 p-3">
              <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">Request Received!</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Thank you, {formData.name}. We have received your custom jewelry request. Our designers will review your ideas and get back to you at <strong>{formData.email}</strong> within 24-48 hours.
          </p>
          <div className="mt-10">
            <a href="/" className="text-sm font-semibold leading-6 text-lopa-900 hover:underline">Back to Home <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">Custom Jewelry Request</h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Have a unique vision? Tell us about your dream piece, and our master jewelers will bring it to life.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-xl sm:mt-20">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block text-sm font-semibold leading-6 text-gray-900">Name</label>
              <div className="mt-2.5">
                <input
                  type="text"
                  name="name"
                  id="name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-lopa-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-900">Email</label>
              <div className="mt-2.5">
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-lopa-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="budget" className="block text-sm font-semibold leading-6 text-gray-900">Budget Range (USD)</label>
              <div className="mt-2.5">
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-lopa-600 sm:text-sm sm:leading-6"
                >
                   <option value="">Select a range</option>
                   <option value="under-500">Under $500</option>
                   <option value="500-1000">$500 - $1,000</option>
                   <option value="1000-2500">$1,000 - $2,500</option>
                   <option value="2500-5000">$2,500 - $5,000</option>
                   <option value="5000+">$5,000+</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="description" className="block text-sm font-semibold leading-6 text-gray-900">Description</label>
              <div className="mt-2.5">
                <textarea
                  name="description"
                  id="description"
                  rows={4}
                  required
                  placeholder="Describe your idea. Mention metal type, gemstones, style, sizing, etc."
                  value={formData.description}
                  onChange={handleChange}
                  className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-lopa-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
               <div className="flex gap-x-4 items-center mb-4 p-4 bg-lopa-50 rounded-lg text-sm text-lopa-800">
                  <span>ℹ️ Have sketches or inspiration photos? Simply describe them above or email them to design@lopa.com after submitting.</span>
               </div>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="block w-full rounded-md bg-lopa-900 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-lopa-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lopa-600"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
