export interface Image {
  id: number;
  url: string;
  alternativeText: string;
}

export interface Category {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  image?: Image;
}

export interface Product {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description: any; // Rich text usually returns markdown or blocks, using any for now to avoid complexity
  price: number;
  images?: Image[];
  category?: Category;
}
