"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, ShieldCheck, Sprout, Droplets, Bug, TrendingUp } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Product } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface HomePageContentProps {
  featuredProducts: Product[];
}

export function HomePageContent({ featuredProducts }: HomePageContentProps) {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const categories = [
    { name: "Growth Promoters & Bio-Stimulants", icon: <TrendingUp className="h-8 w-8" />, color: "bg-green-100 text-green-700" },
    { name: "Soil & Root Conditioners", icon: <Sprout className="h-8 w-8" />, color: "bg-amber-100 text-amber-700" },
    { name: "Liquid Fertilizers", icon: <Droplets className="h-8 w-8" />, color: "bg-blue-100 text-blue-700" },
    { name: "Spray Adjuvants", icon: <ShieldCheck className="h-8 w-8" />, color: "bg-purple-100 text-purple-700" },
    { name: "Organic Extracts", icon: <Leaf className="h-8 w-8" />, color: "bg-emerald-100 text-emerald-700" },
    { name: "Pest & Weed Solutions", icon: <Bug className="h-8 w-8" />, color: "bg-red-100 text-red-700" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 lg:py-32">
        {/* SVG Topographic/Crop-line background texture */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83v58.34l-.83.83H5.373l-.83-.83V.83l.83-.83h49.254zm-2.072 2.072H7.444v55.856h45.111V2.072zM22.08 19.34a2 2 0 11-2.828-2.828 2 2 0 012.828 2.828zm-4.242 4.242a2 2 0 11-2.828-2.828 2 2 0 012.828 2.828zM39.05 40.55a2 2 0 11-2.828-2.828 2 2 0 012.828 2.828zm-4.242 4.242a2 2 0 11-2.828-2.828 2 2 0 012.828 2.828z' fill='%231b4332' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")` }}></div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex-1 space-y-8 text-center lg:text-left"
            >
              <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium border-primary/20 bg-primary/5 text-primary">
                Premium Crop Nutrition
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                Formulas that <br />
                <span className="text-primary italic font-serif">empower growth.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Atulya Crop Science delivers high-performance bio-stimulants, soil conditioners, and crop nutrition designed for superior yields and healthier soil.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <Link href="/products" className={buttonVariants({ size: "lg", className: "px-8 py-6 text-base shadow-sm" })}>
                  Explore Our Range
                </Link>
                <Link href="/dealership" className={buttonVariants({ size: "lg", variant: "outline", className: "px-8 py-6 text-base" })}>
                  Become a Dealer
                </Link>
              </div>
            </motion.div>

            {/* Staggered Product Arrangement */}
            <div className="flex-1 w-full relative h-[400px] lg:h-[600px] hidden md:block">
              <motion.div 
                initial={{ opacity: 0, y: 40, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: -6 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="absolute left-0 top-1/4 w-[240px] h-[320px] rounded-2xl bg-white shadow-xl p-4 border border-border z-10"
              >
                <div className="relative w-full h-full bg-[#faf9f6] rounded-xl overflow-hidden">
                  <Image src="/products/1000316007.jpg" alt="Atulya Product" fill className="object-contain p-2 drop-shadow-md" sizes="240px" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="absolute left-1/4 -top-4 w-[280px] h-[380px] rounded-2xl bg-white shadow-2xl p-4 border border-border z-30"
              >
                <div className="relative w-full h-full bg-[#faf9f6] rounded-xl overflow-hidden">
                  <Image src="/products/1000316010.jpg" alt="Atulya Product" fill className="object-contain p-2 drop-shadow-lg" sizes="280px" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 40, rotate: 8 }}
                animate={{ opacity: 1, y: 0, rotate: 10 }}
                transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                className="absolute right-0 top-1/3 w-[220px] h-[300px] rounded-2xl bg-white shadow-lg p-4 border border-border z-20"
              >
                <div className="relative w-full h-full bg-[#faf9f6] rounded-xl overflow-hidden">
                  <Image src="/products/1000321283.jpg" alt="Atulya Product" fill className="object-contain p-2 drop-shadow-md" sizes="220px" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <h3 className="text-4xl font-bold"><AnimatedNumber value={8} suffix="+" /></h3>
              <p className="text-primary-foreground/80 text-sm uppercase tracking-wider">Years in Business</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold"><AnimatedNumber value={10000} suffix="+" /></h3>
              <p className="text-primary-foreground/80 text-sm uppercase tracking-wider">Farmers Served</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold"><AnimatedNumber value={16} /></h3>
              <p className="text-primary-foreground/80 text-sm uppercase tracking-wider">Products</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-bold"><AnimatedNumber value={25} suffix="+" /></h3>
              <p className="text-primary-foreground/80 text-sm uppercase tracking-wider">Districts Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Bento Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Our Solutions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive crop care from root to fruit.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/products?category=${encodeURIComponent(category.name)}`}>
                  <Card className="h-full hover:shadow-md transition-shadow group cursor-pointer border-muted">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                      <div className={`p-4 rounded-2xl ${category.color} group-hover:scale-110 transition-transform`}>
                        {category.icon}
                      </div>
                      <h3 className="font-semibold text-lg">{category.name}</h3>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div {...fadeIn} className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Products</h2>
                <p className="text-muted-foreground">Our most trusted formulations.</p>
              </div>
              <Link href="/products" className={cn(buttonVariants({ variant: "ghost" }), "hidden md:flex")}>
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product, i) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden h-full flex flex-col hover:shadow-lg transition-all group">
                    <div className="relative h-64 bg-white p-4">
                      {product.images?.[0] ? (
                        <Image
                          src={`/products/${product.images[0]}`}
                          alt={product.name}
                          fill
                          className="object-contain group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Leaf className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                      <div className="mb-2">
                        <Badge variant="secondary" className="text-xs font-normal text-muted-foreground">{product.category}</Badge>
                      </div>
                      <h3 className="font-bold text-xl mb-1">{product.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{product.description}</p>
                      <div className="mt-auto">
                        <Link href={`/products/${product.slug}`} className={buttonVariants({ variant: "outline", className: "w-full" })}>
                          View Details
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 text-center md:hidden">
              <Link href="/products" className={buttonVariants({ variant: "outline" })}>
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Full Lineup / Real Assets */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Complete Range</Badge>
            <h2 className="text-4xl font-bold tracking-tight mb-4 text-foreground">Solutions for Every Stage</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              From soil preparation to harvest, our comprehensive product line ensures your crops get exactly what they need.
            </p>
          </motion.div>
          <motion.div 
            {...fadeIn} 
            className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <div className="relative w-full aspect-[4/3] bg-muted">
              <Image 
                src="/products/1000321266.jpg" 
                alt="Bouncer - Premium Crop Protection" 
                fill 
                className="object-cover" 
                sizes="(max-width: 1024px) 100vw, 1024px" 
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div {...fadeIn} className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold tracking-tight">Ready to boost your yield?</h2>
            <p className="text-xl text-primary-foreground/80">
              Join thousands of farmers across Maharashtra who trust Atulya Crop Science for their agricultural needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "bg-white text-primary hover:bg-white/90")}>
                Get in Touch
              </Link>
              <Link href="/dealership" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "bg-transparent text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/10 hover:text-primary-foreground")}>
                Become a Dealer
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
