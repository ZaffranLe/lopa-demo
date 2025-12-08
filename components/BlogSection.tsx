import React from 'react';
import Link from 'next/link';

const posts = [
  {
    id: 1,
    title: 'Jewelry Trends to Watch in 2025',
    href: '/journal/trends-2025',
    description:
      'From bold gold statement pieces to delicate gemstone layering, discover what is trending in the world of jewelry this year.',
    date: 'Mar 16, 2025',
    datetime: '2025-03-16',
    category: { title: 'Trends', href: '#' },
    author: {
      name: 'Michael Foster',
      role: 'Co-Founder / CTO',
      imageUrl: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    imageUrl: '/images/lopa-banner.png'
  },
  {
    id: 2,
    title: 'The Ultimate Guide to Ring Care',
    href: '/journal/ring-care-guide',
    description:
      'Keep your precious rings looking brand new with our expert tips on cleaning, storage, and maintenance.',
    date: 'Mar 10, 2025',
    datetime: '2025-03-10',
    category: { title: 'Education', href: '#' },
    author: {
      name: 'Lindsay Walton',
      role: 'Front-end Developer',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    imageUrl: '/images/ring.jpg'
  },
  {
    id: 3,
    title: 'Gold vs. Silver: Which is Right for You?',
    href: '/journal/gold-vs-silver',
    description:
      'Choosing the right metal can be tricky. We break down the differences in durability, style, and care for Gold and Silver.',
    date: 'Feb 12, 2025',
    datetime: '2025-02-12',
    category: { title: 'Style', href: '#' },
    author: {
      name: 'Tom Cook',
      role: 'Director of Product',
      imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    imageUrl: '/images/ring-silver.png'
  },
];

export default function BlogSection() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">From the Journal</h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Learn about jewelry care, style tips, and our latest collections.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col items-start justify-between">
              <div className="relative w-full">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <time dateTime={post.datetime} className="text-gray-500">
                    {post.date}
                  </time>
                  <a
                    href={post.category.href}
                    className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                  >
                    {post.category.title}
                  </a>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <a href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{post.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
