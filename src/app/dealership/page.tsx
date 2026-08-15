import Link from "next/link";
import { CheckCircle2, Handshake, TrendingUp, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ContactClient } from "@/app/contact/ContactClient";

export const metadata = {
  title: "Dealership & Distribution | Atulya Crop Science",
  description: "Join our network of 200+ dealers. Become a dealer or distributor of premium agricultural inputs.",
};

export default function DealershipPage() {
  return (
    <div className="flex flex-col min-h-screen pt-8">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4">Join Our Network</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Become a <span className="text-primary">Dealer or Distributor</span></h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We have successfully connected with over 200+ dealers across Maharashtra and beyond. Let's work together to provide farmers with the best crop nutrition solutions.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Why Join the Atulya Crop Science Network?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We believe in building long-term, mutually beneficial relationships with our dealers.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <TrendingUp className="h-8 w-8 text-primary" />, title: "High-Demand Products", desc: "Our products deliver proven results, ensuring high farmer satisfaction and repeat purchases." },
              { icon: <CheckCircle2 className="h-8 w-8 text-primary" />, title: "Quality Assurance", desc: "Stringent quality control means you sell products you can trust." },
              { icon: <Truck className="h-8 w-8 text-primary" />, title: "Reliable Supply Chain", desc: "Timely delivery and robust inventory support for your business." },
              { icon: <Handshake className="h-8 w-8 text-primary" />, title: "Marketing Support", desc: "We provide promotional materials and farmer meeting support." },
            ].map((item, i) => (
              <Card key={i} className="text-center border-none shadow-sm bg-muted/30">
                <CardContent className="pt-6 space-y-4">
                  <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-center">Dealership Requirements</h2>
          <Card>
            <CardContent className="p-8">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-4" />
                  <span className="text-muted-foreground">Valid trade license and necessary agricultural inputs selling licenses (as per state regulations).</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-4" />
                  <span className="text-muted-foreground">Established retail or wholesale presence in the target agricultural market.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-4" />
                  <span className="text-muted-foreground">Commitment to ethical business practices and farmer-centric service.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mr-4" />
                  <span className="text-muted-foreground">Sufficient storage capacity to handle inventory safely.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enquiry Form */}
      <div id="enquiry-form">
        <ContactClient initialSubject="Dealership Enquiry" />
      </div>
    </div>
  );
}

// Dummy badge component for this page since we didn't import it at the top
function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80 ${className || ''}`}>
      {children}
    </span>
  );
}
