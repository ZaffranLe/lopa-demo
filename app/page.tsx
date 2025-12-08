import { getCategories, getProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import RingSizeGuide from '@/components/RingSizeGuide';
import Testimonials from '@/components/Testimonials';
import BlogSection from '@/components/BlogSection';
import FAQ from '@/components/FAQ';
import CustomOrderCTA from '@/components/CustomOrderCTA';

export default async function Home() {
  const categories = await getCategories();
  const products = await getProducts();

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <div className="relative w-full">
        <img 
          src="/images/lopa-banner.png" 
          alt="LOPA Silver - Touch the Emotion" 
          className="w-full h-auto object-cover max-h-[500px]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
          <h2 className="text-2xl font-bold text-gray-900">Collections</h2>
          <div className="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:space-y-0">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <CustomOrderCTA />
        <RingSizeGuide />
        <Testimonials />
        <BlogSection />
        <FAQ />
      </div>
    </div>
  );
}
