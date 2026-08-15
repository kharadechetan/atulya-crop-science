import { getFeaturedProducts } from "@/lib/products";
import { HomePageContent } from "./HomePageContent";

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();
  
  return <HomePageContent featuredProducts={featuredProducts} />;
}
