import { getAllProducts } from "@/lib/products";
import { ProductsClient } from "./ProductsClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products | Atulya Crop Science",
  description: "Browse our range of crop nutrition products, bio-stimulants, soil conditioners, and spray adjuvants.",
};

export default async function ProductsPage() {
  const products = await getAllProducts();
  
  return <ProductsClient products={products} />;
}
