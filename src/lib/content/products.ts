// lib/content/products.ts
import type { Product } from "../../types/product";

const products: Product[] = [
  {
    slug: "eunoia",
    name: "Eunoia AGI",
    category: "AGI",
    tagline: "Generational AGI engine built for long-horizon thinking.",
    status: "In development",
    href: "/products/eunoia",
  },
  {
    slug: "velin",
    name: "Velin",
    category: "Emotional AI",
    tagline: "Presence system for real, emotionally aware conversations.",
    status: "Private alpha",
    href: "/products/velin",
  },
  {
    slug: "mg-sglora",
    name: "MG-SGLoRA",
    category: "Infrastructure",
    tagline: "Meta-genetic sparse adaptation for serious model control.",
    status: "Research / internal",
    href: "/products/mg-sglora",
  },
  {
    slug: "eunoia-sigma",
    name: "Eunoia Sigma",
    category: "World model",
    tagline: "Neuroplasticity-inspired world model for evolving environments.",
    status: "Research",
    href: "/products/eunoia-sigma",
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.slice(0, limit);
}
