import Image from "next/image";
import { CheckCircle2, Award, Milestone, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "About Us | Atulya Crop Science",
  description: "Learn about Atulya Crop Science's mission, leadership, and our commitment to farmers.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-8">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">About <span className="text-primary">Atulya Crop Science</span></h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Based in Solapur, Maharashtra, we are dedicated to providing innovative crop nutrition and soil conditioning solutions for sustainable agriculture.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To empower farmers with high-quality, effective, and environmentally conscious agricultural inputs. We strive to improve crop yields and soil health, ensuring prosperity from the ground up to the sky.
              </p>
              <ul className="space-y-3 pt-4">
                {[
                  "Delivering science-backed crop nutrition",
                  "Enhancing soil fertility and sustainability",
                  "Supporting farmers with expert guidance",
                  "Maintaining uncompromising product quality"
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10"></div>
              <Image
                src="/images/farmer_mission.jpg"
                alt="Farmer working in field at sunrise"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership - Placeholder for Owner info */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Our Leadership</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Guiding Atulya Crop Science with experience and vision.</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden border-none shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-full min-h-[320px] overflow-hidden border-r border-border/40">
                  <Image
                    src="/owner/file_0000000085208211b595016aa4ae488d.png"
                    alt="Atul Kharade - Founder of Atulya Crop Science"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority
                  />
                </div>
                <div className="p-8 md:col-span-2 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-foreground mb-1">Atul Kharade</h3>
                  <p className="text-primary font-medium mb-4">Founder <span className="text-muted-foreground font-normal">| BSc Agri</span></p>
                  <div className="space-y-4 text-muted-foreground italic border-l-4 border-primary/30 pl-4">
                    <p>
                      "With a strong foundation in agricultural sciences, my vision for Atulya Crop Science has always been to bridge the gap between advanced crop nutrition and the practical needs of Indian farmers. We are committed to delivering science-backed, high-quality soil and plant health solutions that drive sustainable prosperity from the ground up."
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications & Quality */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Quality & Certifications</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We adhere to stringent quality standards to ensure the best for your crops.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6 space-y-4">
                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center text-primary mb-4">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-lg">Govt. Approved Scheme</h3>
                <p className="text-sm text-muted-foreground">
                  Supported under the Central Govt. Approved Agri Clinic & Agri Business Scheme.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6 space-y-4">
                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center text-primary mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-lg">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">
                  Every product undergoes strict quality checks before reaching the farmers.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6 space-y-4">
                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center text-primary mb-4">
                  <Milestone className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-lg">Proven Results</h3>
                <p className="text-sm text-muted-foreground">
                  Trusted by thousands of farmers with consistent positive field results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
