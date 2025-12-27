export interface Product {
  productId: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  mainImage: string | null;
  images: string[] | null;
}

export interface DatabaseProduct {
  id: string;
  productId: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  mainImage: string | null;
  images: string[] | null;
  createdAt: string;
  updatedAt: string;
}
