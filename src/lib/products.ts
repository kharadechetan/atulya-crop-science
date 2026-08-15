import fs from "fs/promises";
import path from "path";

// IMPORTANT FOR MAINTAINERS:
// Several products are marked with "verified: false".
// This indicates that some of their data (like exact composition percentages, pack sizes, dosage, 
// and registration numbers) are unconfirmed because they were transcribed from unclear labels.
// NEVER render `verificationNotes` on the live site.
// Do not display guessed numbers for unverified data.

export interface CompanyInfo {
  email: string;
  phonePrimary: string;
  phoneSecondary: string;
  address: string;
}

export interface Product {
  slug: string;
  name: string;
  nameLocal?: string;
  category: string;
  form: string;
  headline: string;
  headlineLocal?: string;
  tagline: string;
  taglineLocal?: string;
  description: string;
  keyBenefits: string[];
  dosage?: string;
  applicationMethod?: string;
  targetCrops?: string[];
  packSizes?: string[];
  images: string[];
  verified: boolean;
  verificationNotes?: string;
  composition?: string;
  registrationNumber?: string;
  featured?: boolean;
}

export interface ProductData {
  brand: string;
  brandTagline: string;
  company: CompanyInfo;
  products: Product[];
}

export async function getProductData(): Promise<ProductData> {
  const dataPath = path.join(process.cwd(), "data", "products.json");
  const fileContents = await fs.readFile(dataPath, "utf8");
  return JSON.parse(fileContents) as ProductData;
}

export async function getAllProducts(): Promise<Product[]> {
  const data = await getProductData();
  return data.products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getAllProducts();
  return products.filter((p) => p.featured);
}
