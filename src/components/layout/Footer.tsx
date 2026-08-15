import Link from "next/link"
import { Phone, Mail, MapPin, Sprout } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sprout className="h-6 w-6 text-accent" />
              <h3 className="text-2xl font-heading font-bold tracking-tight">Atulya Crop Science</h3>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Ground to Sky. We provide high-quality crop nutrition products, bio-stimulants, and soil conditioners to empower farmers.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/dealership" className="hover:text-white transition-colors">Dealership</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Products</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/products?category=Plant%20Growth%20Promoter" className="hover:text-white transition-colors">Growth Promoters</Link></li>
              <li><Link href="/products?category=Liquid%20Fertilizer" className="hover:text-white transition-colors">Liquid Fertilizers</Link></li>
              <li><Link href="/products?category=Soil%20Conditioner" className="hover:text-white transition-colors">Soil Conditioners</Link></li>
              <li><Link href="/products?category=Spray%20Adjuvant" className="hover:text-white transition-colors">Spray Adjuvants</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                <span>Atulya Agro House, 1st Floor, Plot No. 8, Near Kisan Petrol Pump, Wijapur Road, Solapur - 413004 (Maharashtra)</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 shrink-0" />
                <span>+91 9175961824 / +91 8600871980</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 shrink-0" />
                <span>atulyacropscience2017@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Atulya Crop Science. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
