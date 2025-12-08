import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const MOCK_POSTS = {
  'trends-2025': {
    title: 'Jewelry Trends to Watch in 2025',
    date: 'Mar 16, 2025',
    author: 'Michael Foster',
    category: 'Trends',
    image: '/images/lopa-banner.png',
    content: `
      <p class="lead">From bold gold statement pieces to delicate gemstone layering, the jewelry world is evolving. Here is what is trending this year.</p>
      
      <h3>1. Chunky Gold Chains</h3>
      <p>Gold is back and bigger than ever. Expect to see oversized chains and bold textures dominating the scene.</p>
      
      <h3>2. Colorful Gemstones</h3>
      <p>People are moving away from traditional diamonds and embracing the vibrant hues of rubies, emeralds, and sapphires. It's all about expressing personality through color.</p>
      
      <h3>3. Sustainable Luxury</h3>
      <p>Ethical sourcing is no longer a niche; it's a requirement. Consumers are demanding transparency in how their jewelry is made.</p>
    `
  },
  'ring-care-guide': {
    title: 'The Ultimate Guide to Ring Care',
    date: 'Mar 10, 2025',
    author: 'Lindsay Walton',
    category: 'Education',
    image: '/images/ring.jpg',
    content: `
      <p class="lead">Your jewelry is an investment. Keep your precious rings looking brand new with our expert tips on cleaning, storage, and maintenance.</p>
      
      <h3>Cleaning at Home</h3>
      <p>For most gold and gemstone rings, a simple solution of warm water and mild dish soap works wonders. Soak for 10-20 minutes and gently brush with a soft toothbrush.</p>
      
      <h3>Storage</h3>
      <p>Store your rings separately to prevent scratching. Soft pouches or lined jewelry boxes are ideal.</p>
      
      <h3>Annual Checkups</h3>
      <p>Visit a jeweler once a year to check for loose prongs or wear and tear. Prevention is key to avoiding lost stones.</p>
    `
  },
  'gold-vs-silver': {
    title: 'Gold vs. Silver: Which is Right for You?',
    date: 'Feb 12, 2025',
    author: 'Tom Cook',
    category: 'Style',
    image: '/images/ring-silver.png',
    content: `
      <p class="lead">Choosing the right metal involves more than just color preference. We break down the differences in durability, style, and care for Gold and Silver.</p>
      
      <h3>Durability</h3>
      <p>Gold is generally softer than silver but is less prone to tarnish. 14k or 18k gold offers a good balance of purity and strength for daily wear.</p>
      
      <h3>Maintenance</h3>
      <p>Silver requires more frequent polishing to remove tarnish. Gold simply needs occasional cleaning to maintain its shine.</p>
      
      <h3>Style</h3>
      <p>Silver offers a cool, modern look that pairs well with cool skin tones. Gold provides warmth and a classic, timeless appeal.</p>
    `
  }
};

export default async function JournalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // @ts-ignore
  const post = MOCK_POSTS[slug];

  if (!post) {
    return notFound();
  }

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-lopa-900 mb-8 transition">
           <ArrowLeft size={16} className="mr-2" />
           Back to Home
        </Link>

        <div className="text-center">
            <p className="text-base font-semibold leading-7 text-lopa-900">{post.category}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-serif">{post.title}</h1>
            <p className="mt-4 text-base text-gray-500">By {post.author} • {post.date}</p>
        </div>
        
        <figure className="mt-10">
          <img
            className="aspect-video w-full rounded-xl object-cover bg-gray-50"
            src={post.image}
            alt={post.title}
          />
        </figure>

        <div className="mt-10 max-w-none text-gray-700 leading-8 space-y-6">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </div>
    </div>
  );
}
