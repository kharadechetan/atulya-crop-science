"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, Leaf, Sprout, ShieldCheck, Droplets, Package, Scale, FileText, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Product } from "@/lib/products";

// Helper for category icons
const categoryIcons: Record<string, any> = {
  "Plant Growth Promoter": Sprout,
  "Liquid Fertilizer": Droplets,
  "Soil Conditioner": Leaf,
  "Spray Adjuvant": ShieldCheck,
};

export function ProductDetailClient({ product, relatedProducts }: { product: Product, relatedProducts: Product[] }) {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const nextImage = () => {
    setCurrentImageIdx((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIdx((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const CategoryIcon = categoryIcons[product.category] || Leaf;

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Breadcrumbs Banner */}
      <div className="bg-primary/5 py-4 mb-8 md:mb-16 border-b border-border/40">
        <div className="container mx-auto px-4">
          <nav className="flex items-center text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors font-medium">Home</Link>
            <ChevronRight className="h-4 w-4 mx-2 opacity-50" />
            <Link href="/products" className="hover:text-primary transition-colors font-medium">Products</Link>
            <ChevronRight className="h-4 w-4 mx-2 opacity-50" />
            <span className="text-primary font-semibold">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-square w-full bg-[#faf9f6] rounded-2xl overflow-hidden border border-border/60 shadow-sm group">
              <div className="absolute top-4 left-4 z-10">
                <Badge variant="outline" className="bg-white/90 backdrop-blur-sm border-primary/20 text-primary shadow-sm px-3 py-1.5 flex items-center gap-2">
                  <CategoryIcon className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">{product.category}</span>
                </Badge>
              </div>

              {product.images?.length > 0 ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImageIdx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 p-8 flex items-center justify-center"
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={`/products/${product.images[currentImageIdx]}`}
                          alt={`${product.name} - View ${currentImageIdx + 1}`}
                          fill
                          className="object-contain drop-shadow-xl"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          priority
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  
                  {product.images.length > 1 && (
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      <Button variant="outline" size="icon" className="rounded-full shadow-md bg-white hover:bg-muted border-border/50" onClick={prevImage}>
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full shadow-md bg-white hover:bg-muted border-border/50" onClick={nextImage}>
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full bg-muted/30 flex flex-col items-center justify-center">
                  <Leaf className="h-16 w-16 text-muted-foreground/30 mb-4" />
                  <span className="text-muted-foreground font-medium">Image Coming Soon</span>
                </div>
              )}
            </div>
            
            {/* Thumbnail Strip */}
            {product.images?.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIdx(idx)}
                    className={`relative w-24 h-24 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all duration-300 ${currentImageIdx === idx ? 'border-primary shadow-md bg-[#faf9f6]' : 'border-border/40 opacity-60 hover:opacity-100 bg-white hover:border-primary/50'}`}
                  >
                    <Image
                      src={`/products/${img}`}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      className="object-contain p-3"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Right Column: Product Info & Sections */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-foreground inline-block">{product.name}</h1>
              {product.nameLocal && <span className="text-2xl text-muted-foreground ml-3 align-baseline font-serif italic">({product.nameLocal})</span>}
              <p className="text-2xl text-primary font-serif italic mt-4">{product.headline}</p>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-3xl">
              {product.description}
            </p>

            {/* Detailed Sections using Cards */}
            <div className="space-y-6 mb-12 flex-1">
              
              {/* Key Benefits */}
              {product.keyBenefits && product.keyBenefits.length > 0 && (
                <Card className="border-border/60 shadow-sm overflow-hidden">
                  <CardHeader className="bg-primary/5 pb-4 border-b border-border/40 py-4">
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Key Benefits
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                      {product.keyBenefits.map((benefit, i) => (
                        <li key={i} className="flex items-start">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 mr-3 shrink-0" />
                          <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Target Crops & Application */}
              {(product.targetCrops || product.applicationMethod) && (
                <div className="grid md:grid-cols-2 gap-6">
                  {product.targetCrops && product.targetCrops.length > 0 && (
                    <Card className="border-border/60 shadow-sm overflow-hidden">
                      <CardHeader className="bg-amber-50/50 pb-4 border-b border-border/40 py-4">
                        <CardTitle className="text-lg font-heading flex items-center gap-2 text-amber-800">
                          <Sprout className="h-5 w-5" />
                          Target Crops
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <div className="flex flex-wrap gap-2">
                          {product.targetCrops.map(crop => (
                            <Badge key={crop} variant="outline" className="bg-white border-amber-200/50 text-amber-900 shadow-sm">
                              {crop}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  
                  {product.applicationMethod && (
                    <Card className="border-border/60 shadow-sm overflow-hidden">
                      <CardHeader className="bg-blue-50/50 pb-4 border-b border-border/40 py-4">
                        <CardTitle className="text-lg font-heading flex items-center gap-2 text-blue-800">
                          <FileText className="h-5 w-5" />
                          Application Method
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-6">
                        <p className="text-muted-foreground">{product.applicationMethod}</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {/* Verified Technical Specs (Composition, Dosage, Pack Sizes) */}
              <Card className="border-border/60 shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50/50 pb-4 border-b border-border/40 py-4">
                  <CardTitle className="text-lg font-heading flex items-center gap-2 text-slate-800">
                    <Scale className="h-5 w-5" />
                    Technical Specifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  {product.verified && (product.composition || product.dosage || (product.packSizes && product.packSizes.length > 0 && product.packSizes[0] !== "Not specified on available label — confirm before publishing")) ? (
                    <div className="space-y-6">
                      {product.composition && (
                        <div>
                          <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                            Composition
                          </h4>
                          <p className="text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/40">{product.composition}</p>
                        </div>
                      )}
                      
                      <div className="grid sm:grid-cols-2 gap-6">
                        {product.dosage && (
                          <div>
                            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Recommended Dosage</h4>
                            <p className="text-muted-foreground bg-muted/30 p-3 rounded-lg border border-border/40">{product.dosage}</p>
                          </div>
                        )}
                        
                        {product.packSizes && product.packSizes.length > 0 && product.packSizes[0] !== "Not specified on available label — confirm before publishing" && (
                          <div>
                            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Available Pack Sizes</h4>
                            <div className="flex flex-wrap gap-2">
                              {product.packSizes.map((size) => (
                                <Badge key={size} variant="secondary" className="px-3 py-1.5 font-medium bg-muted/50 border border-border/50 text-foreground">
                                  <Package className="h-3.5 w-3.5 mr-1.5 inline" />
                                  {size}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-4 bg-amber-50/50 border border-amber-200/50 rounded-xl p-5">
                      <Info className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-amber-900 mb-1">Specifications Available on Request</h4>
                        <p className="text-sm text-amber-800/80 leading-relaxed">
                          Please contact our agronomy team for full technical specifications, exact composition details, and tailored application guidelines for your specific crop.
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

            </div>

            {/* CTA */}
            <div className="sticky bottom-4 z-30 bg-background/80 backdrop-blur-md p-4 -mx-4 md:mx-0 rounded-xl border border-border/50 shadow-lg md:static md:bg-transparent md:p-0 md:border-none md:shadow-none mt-auto">
              <Link href={`/contact?subject=Enquiry about ${encodeURIComponent(product.name)}`} className={buttonVariants({ size: "lg", className: "w-full py-6 text-lg shadow-sm" })}>
                Enquire About {product.name}
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <>
            <Separator className="my-20 opacity-50" />
            <section className="mb-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-heading font-bold text-foreground">You May Also Need</h2>
                <p className="text-muted-foreground mt-2">Complementary products to maximize your results.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => {
                   const RelIcon = categoryIcons[relatedProduct.category] || Leaf;
                   return (
                    <Card key={relatedProduct.slug} className="overflow-hidden h-full flex flex-col hover:shadow-xl transition-all duration-300 border-border/60 bg-[#fcfbf9] group">
                      <div className="relative aspect-square w-full bg-[#faf9f6] p-6 border-b border-border/40">
                        <div className="absolute top-3 left-3 z-10">
                          <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-primary/20 text-primary shadow-sm px-2 py-0.5 flex items-center gap-1.5">
                            <RelIcon className="h-3 w-3" />
                            <span className="text-[9px] font-medium uppercase tracking-wider">{relatedProduct.category}</span>
                          </Badge>
                        </div>
                        {relatedProduct.images?.[0] ? (
                          <Image
                            src={`/products/${relatedProduct.images[0]}`}
                            alt={relatedProduct.name}
                            fill
                            className="object-contain p-6 drop-shadow-md group-hover:scale-105 transition-transform duration-300 ease-out"
                          />
                        ) : (
                          <div className="w-full h-full bg-muted/50 flex items-center justify-center rounded-lg">
                            <Leaf className="h-8 w-8 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                      <CardContent className="p-5 flex-1 flex flex-col">
                        <h3 className="font-heading font-bold text-lg mb-2 text-foreground">{relatedProduct.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1 leading-relaxed">
                          {relatedProduct.description}
                        </p>
                        <Link href={`/products/${relatedProduct.slug}`} className={buttonVariants({ variant: "outline", className: "w-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors text-sm font-medium" })}>
                          View Details
                        </Link>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
