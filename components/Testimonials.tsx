import React from 'react';

const reviews = [
  {
    id: 1,
    rating: 5,
    content: "The custom ring configurator is a game changer! I was able to design the perfect engagement ring for my fiancé. She absolutely loves it.",
    author: "Alex Morgan",
    date: "March 15, 2025",
  },
  {
    id: 2,
    rating: 5,
    content: "Incredible quality and craftsmanship. The gold finish is stunning and the gemstone sparkles beautifully. Highly recommend LOPA.",
    author: "Sarah Thompson",
    date: "April 2, 2025",
  },
  {
    id: 3,
    rating: 4,
    content: "Great service and fast shipping. The ring sizing guide was spot on. Fits perfectly!",
    author: "Michael Chen",
    date: "February 28, 2025",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-lopa-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-lopa-900">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by thousands of customers
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Don't just take our word for it. Read what our customers have to say about their LOPA experience.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id} className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`h-5 w-5 flex-shrink-0 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ))}
                </div>
                <blockquote className="flex-1 leading-7 text-gray-700">
                  "{review.content}"
                </blockquote>
                <div className="mt-6 border-t border-gray-100 pt-6">
                  <div className="font-semibold text-gray-900">{review.author}</div>
                  <div className="text-sm text-gray-500">{review.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
