import Link from 'next/link';
import React from 'react';

export default function CustomOrderCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-lopa-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-serif">
            Design Your Dream Piece
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-lopa-100">
            Can't find exactly what you're looking for? Our master jewelers can bring your unique vision to life. From custom sizing to bespoke designs, we do it all.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/custom-order"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-lopa-900 shadow-sm hover:bg-lopa-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start Custom Request
            </Link>
            <Link href="/journal/trends-2025" className="text-sm font-semibold leading-6 text-white">
              View Inspiration <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
