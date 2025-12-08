import React from 'react';

export default function RingSizeGuide() {
  return (
    <div className="bg-lopa-900 text-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-lopa-100">Fitting Guide</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl font-serif">
            Find Your Perfect Fit
          </p>
          <p className="mt-6 text-lg leading-8 text-lopa-50">
            Unsure of your ring size? Follow these simple steps to measure your finger accurately at home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          
          {/* Step 1 */}
          <div className="flex flex-col items-center">
             <div className="w-24 h-24 bg-lopa-500 rounded-full flex items-center justify-center mb-6 shadow-lg text-4xl font-bold">
               1
             </div>
             <h3 className="text-xl font-bold mb-4">Wrap & Mark</h3>
             <p className="text-lopa-100">
               Wrap a piece of string or paper strip around the base of your finger. Mark where the ends overlap.
             </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
             <div className="w-24 h-24 bg-lopa-500 rounded-full flex items-center justify-center mb-6 shadow-lg text-4xl font-bold">
               2
             </div>
             <h3 className="text-xl font-bold mb-4">Measure</h3>
             <p className="text-lopa-100">
               Lay the string or paper flat and measure the length in millimeters using a ruler.
             </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center">
             <div className="w-24 h-24 bg-lopa-500 rounded-full flex items-center justify-center mb-6 shadow-lg text-4xl font-bold">
               3
             </div>
             <h3 className="text-xl font-bold mb-4">Compare</h3>
             <p className="text-lopa-100">
               Compare your measurement with our size chart to find your match. When in doubt, size up.
             </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button className="rounded-md bg-white text-lopa-900 px-8 py-3 font-bold hover:bg-lopa-50 transition">
             View Full Size Chart
          </button>
        </div>


      </div>
    </div>
  );
}
