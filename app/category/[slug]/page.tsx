import React from 'react';
import { notFound } from 'next/navigation';
import { getProducts, getCategories } from '@/lib/api'; 
import ProductCard from '@/components/ProductCard';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Fetch data
  const categories = await getCategories();
  const category = categories.find(c => c.slug === slug);
  const products = await getProducts(slug);

  if (!category) {
    return notFound();
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
          <div className="border-b border-gray-200 pb-10">
            <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900">{category.name}</h1>
            <p className="mt-4 text-base text-gray-500">
               Explore our collection of {category.name.toLowerCase()}.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map((product) => (
               <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {products.length === 0 && (
             <p className="mt-10 text-gray-500">No products found in this category.</p>
          )}
        </div>
      </div>
    </div>
  );
}
