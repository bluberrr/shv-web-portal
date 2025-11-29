// types/product.ts
export type ProductCategory =
  | "AGI"
  | "Emotional AI"
  | "Infrastructure"
  | "World model"
  | "Other";

export type ProductStatus =
  | "In development"
  | "Private alpha"
  | "Beta"
  | "Available"
  | "Research"
  | "Internal";

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory | string;
  tagline: string;
  status: ProductStatus | string;
  href: string;
}
