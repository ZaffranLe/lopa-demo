import { Category, Product } from './types';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from './mockData';

// Helper to simulate network delay if needed, optionally remove for instant demo
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const STRAPI_URL = ''; // Not used for mock data, but kept empty to handle URL construction if needed

export async function getCategories(): Promise<Category[]> {
  // await delay(500); 
  return MOCK_CATEGORIES;
}

export async function getProducts(categorySlug?: string): Promise<Product[]> {
  // await delay(500);
  if (categorySlug) {
    return MOCK_PRODUCTS.filter(p => p.category?.slug === categorySlug);
  }
  return MOCK_PRODUCTS;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  // await delay(500);
  return MOCK_PRODUCTS.find(p => p.slug === slug);
}

