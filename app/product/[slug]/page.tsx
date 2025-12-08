import { getProduct } from '@/lib/api';
import RingConfigurator from '@/components/RingConfigurator';
import AdvancedRingConfigurator from '@/components/AdvancedRingConfigurator';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return <div>Product not found</div>;
  }

  const imageUrl = product.images?.[0]?.url 
    ? product.images[0].url 
    : 'https://placehold.co/600x400';

  return (
    <div className="bg-white">
      <div className="pt-6">
        {/* Image gallery */}
        {/* Configurator */}
        <div className="mx-auto mt-6 max-w-7xl sm:px-6 lg:px-8">
             {slug === 'pro-custom-ring' ? <AdvancedRingConfigurator /> : <RingConfigurator />}
        </div>

        {/* Product info */}
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto,auto,1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h1>
          </div>

          {/* Options */}
          {/* Options - Hidden as Configurator handles this now */}
          {/* <div className="mt-4 lg:row-span-3 lg:mt-0">
            <h2 className="sr-only">Product information</h2>
            <p className="text-3xl tracking-tight text-gray-900">${product.price}</p>

            <form className="mt-10">
              <button
                type="submit"
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Add to bag
              </button>
            </form>
          </div> */}

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6">
            {/* Description and details */}
            <div>
              <h3 className="sr-only">Description</h3>
              <div className="space-y-6">
                <p className="text-base text-gray-900">
                  {typeof product.description === 'string' 
                    ? product.description 
                    : 'Product description available.'}
                </p> 
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
