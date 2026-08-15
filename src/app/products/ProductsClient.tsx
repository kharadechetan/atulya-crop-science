"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sprout, Droplets, Leaf, ShieldCheck, ChevronRight, ChevronLeft, Bug, Filter, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants, Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Product } from "@/lib/products";

// Map categories to icons and descriptions
const categoryConfig: Record<string, { icon: any; description: string }> = {
  "Plant Growth Promoter / Bio-Stimulant": { icon: Sprout, description: "Boost crop vigor, root development, and overall yield potential." },
  "Liquid Fertilizer / Drip Nutrition": { icon: Droplets, description: "Fast-acting, readily absorbable nutrients for critical growth stages." },
  "Soil Conditioner / Root Stimulant": { icon: Leaf, description: "Improve soil structure, moisture retention, and microbial activity." },
  "Organic Bio-Stimulant / Seaweed Extract": { icon: Sprout, description: "Natural extracts to enhance plant resilience and growth." },
  "Root Growth / Crop Nutrition": { icon: Leaf, description: "Targeted nutrition for robust root systems." },
  "Humic/Fulvic Acid Soil & Root Conditioner": { icon: Leaf, description: "Enhance soil biology and nutrient availability." },
  "Herbicide Effect Booster / Adjuvant": { icon: ShieldCheck, description: "Improve the efficacy of herbicides." },
  "Multi-Nutrient (NPK + Micronutrient) Liquid Fertilizer": { icon: Droplets, description: "Comprehensive nutrition for all growth stages." },
  "Multi-Purpose Crop Input": { icon: Sprout, description: "Versatile solutions for various crop needs." },
  "Humic/Fulvic Acid Plant Growth Promoter": { icon: Sprout, description: "Stimulate plant growth naturally." },
  "Silicone-Based Spray Adjuvant": { icon: ShieldCheck, description: "Enhance spread and penetration of foliar sprays." },
  "Wetting & Spreading Agent": { icon: ShieldCheck, description: "Improve spray coverage and efficiency." },
  "Botanical Pest Control (likely neem-based)": { icon: Bug, description: "Natural solutions for pest management." },
  "Potassium-Based Nutrient Uptake Enhancer": { icon: Droplets, description: "Improve nutrient absorption and utilization." },
  "Liquid Bio-Organic Herbal Extract": { icon: Sprout, description: "Herbal extracts for plant health and vigor." },
  "Crop Nutrition / Crop Care Liquid": { icon: Droplets, description: "Essential care for healthy, productive crops." },
};

function getCategoryIcon(category: string) {
  const config = categoryConfig[category];
  return config ? config.icon : Leaf;
}

function getCategoryDescription(category: string) {
  const config = categoryConfig[category];
  return config ? config.description : "Premium crop nutrition solutions for healthier yields.";
}

function ProductCard({ product }: { product: Product }) {
  const Icon = getCategoryIcon(product.category);
  
  return (
    <Card className="overflow-hidden h-full flex flex-col shadow-sm hover:shadow-md transition-all duration-300 group border-border/60 bg-[#fcfbf9]">
      <div className="relative aspect-square w-full bg-[#faf9f6] p-6 border-b border-border/40">
        <div className="absolute top-4 left-4 z-10">
          <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-primary/20 text-primary shadow-sm px-2.5 py-1 flex items-center gap-1.5">
            <Icon className="h-3.5 w-3.5" />
            <span className="text-[10px] font-medium uppercase tracking-wider truncate max-w-[150px]">{product.category.split('/')[0]}</span>
          </Badge>
        </div>
        {product.images?.[0] ? (
          <Image
            src={`/products/${product.images[0]}`}
            alt={product.name}
            fill
            className="object-contain p-6 group-hover:scale-[1.03] transition-transform duration-300 ease-out drop-shadow-md"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-muted/50 flex items-center justify-center rounded-lg">
            <Leaf className="h-12 w-12 text-muted-foreground/30" />
          </div>
        )}
      </div>
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="mb-1">
          <h3 className="font-heading font-bold text-xl inline-block text-foreground">{product.name}</h3>
          {product.nameLocal && <span className="text-sm text-muted-foreground ml-2">({product.nameLocal})</span>}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1 leading-relaxed">
          {product.description}
        </p>
        
        {product.keyBenefits && product.keyBenefits.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {product.keyBenefits.slice(0, 2).map((benefit, idx) => (
              <Badge key={idx} variant="secondary" className="bg-primary/5 text-primary/80 border-none font-normal text-xs px-2 py-0.5 truncate max-w-full">
                {benefit}
              </Badge>
            ))}
            {product.keyBenefits.length > 2 && (
              <Badge variant="secondary" className="bg-muted text-muted-foreground border-none font-normal text-xs px-2 py-0.5">
                +{product.keyBenefits.length - 2} more
              </Badge>
            )}
          </div>
        )}
        
        <Link href={`/products/${product.slug}`} className={buttonVariants({ variant: "outline", className: "w-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors text-sm font-medium" })}>
          View Details
        </Link>
      </CardContent>
    </Card>
  );
}

export function ProductsClient({ products }: { products: Product[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const carouselRef = useRef<HTMLDivElement>(null);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return Array.from(cats);
  }, [products]);

  // Featured products
  const featuredProducts = useMemo(() => {
    return products.filter(p => p.featured);
  }, [products]);

  // Filter products based on search and selected category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  // Group filtered products by category
  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    filteredProducts.forEach(product => {
      if (!groups[product.category]) {
        groups[product.category] = [];
      }
      groups[product.category].push(product);
    });
    return groups;
  }, [filteredProducts]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      carouselRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col space-y-2 py-4">
      <h3 className="font-heading font-bold text-lg mb-2 text-foreground px-4">Categories</h3>
      <button
        onClick={() => { setSelectedCategory(null); setIsSidebarOpen(false); }}
        className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${selectedCategory === null ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-muted-foreground hover:text-foreground'}`}
      >
        All Products
      </button>
      {categories.map((cat) => {
        const Icon = getCategoryIcon(cat);
        return (
          <button
            key={cat}
            onClick={() => { setSelectedCategory(cat); setIsSidebarOpen(false); }}
            className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-3 ${selectedCategory === cat ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-muted-foreground hover:text-foreground'}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="line-clamp-2 leading-tight">{cat}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="bg-background min-h-screen flex flex-col">
      {/* Top Mobile/Tablet Search & Filter Bar */}
      <div className="sticky top-16 z-40 w-full bg-background/90 backdrop-blur-md border-b border-border/50 py-4 shadow-sm lg:hidden">
        <div className="container mx-auto px-4 flex gap-4 items-center">
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger className={buttonVariants({ variant: "outline", size: "icon", className: "shrink-0 bg-white shadow-sm border-border/60" })}>
              <Filter className="h-4 w-4" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[350px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="text-left font-heading">Filters</SheetTitle>
              </SheetHeader>
              <SidebarContent />
            </SheetContent>
          </Sheet>
          
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products..."
              className="pl-9 h-10 bg-white shadow-sm border-border/60"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12 flex flex-col lg:flex-row gap-8 lg:gap-12">
        
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-28 bg-white border border-border/40 rounded-2xl p-4 shadow-sm">
            <div className="relative w-full mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                className="pl-9 h-10 bg-[#faf9f6] border-transparent focus-visible:ring-primary/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="max-h-[calc(100vh-250px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-muted-foreground/20">
              <SidebarContent />
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 space-y-24">
          
          {/* Best Sellers Carousel */}
          {!selectedCategory && !searchQuery && featuredProducts.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-heading font-bold text-foreground">Best Sellers</h2>
                  <p className="text-muted-foreground mt-2">Our most trusted and highly recommended solutions.</p>
                </div>
                <div className="hidden sm:flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => scrollCarousel('left')} className="rounded-full shadow-sm bg-white hover:bg-muted">
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => scrollCarousel('right')} className="rounded-full shadow-sm bg-white hover:bg-muted">
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              
              <div 
                ref={carouselRef}
                className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
              >
                {featuredProducts.map(product => (
                  <div key={product.slug} className="min-w-[280px] w-[85vw] sm:w-[320px] shrink-0 snap-start">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Categorized Product Grid */}
          <div className="space-y-24">
            <AnimatePresence>
              {Object.keys(groupedProducts).length > 0 ? (
                Object.entries(groupedProducts).map(([category, prods]) => {
                  const Icon = getCategoryIcon(category);
                  return (
                    <motion.section
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="scroll-mt-32"
                      id={`category-${category.replace(/\s+/g, '-').toLowerCase()}`}
                    >
                      <div className="mb-10 flex flex-col md:flex-row md:items-end gap-4 border-b border-border/40 pb-6">
                        <div className="bg-primary/5 p-3 rounded-xl w-fit shrink-0">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-heading font-bold text-foreground">{category}</h2>
                          <p className="text-lg text-muted-foreground mt-1 max-w-2xl">{getCategoryDescription(category)}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10 items-stretch">
                        {prods.map((product) => (
                          <ProductCard key={product.slug} product={product} />
                        ))}
                      </div>
                    </motion.section>
                  );
                })
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-20 text-center text-muted-foreground bg-muted/30 rounded-2xl border border-dashed border-border"
                >
                  <div className="flex justify-center mb-4">
                    <Search className="h-10 w-10 text-muted-foreground/40" />
                  </div>
                  <h3 className="text-xl font-heading font-medium text-foreground mb-2">No products found</h3>
                  <p>We couldn't find any products matching "{searchQuery}". Try adjusting your filters.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

      </div>
    </div>
  );
}
