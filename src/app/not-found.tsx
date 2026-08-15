import Link from "next/link";
import { Sprout } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-background">
      <div className="relative">
        <Sprout className="h-32 w-32 text-primary opacity-20 mb-8" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl font-heading font-bold text-primary">404</h1>
        </div>
      </div>
      <h2 className="text-3xl font-heading font-bold tracking-tight mb-4 text-foreground">
        Looks like we're out of bounds.
      </h2>
      <p className="text-lg text-muted-foreground mb-8 max-w-md">
        We couldn't find the page you're looking for. It might have been moved or the roots haven't grown here yet.
      </p>
      <Link href="/" className={buttonVariants({ size: "lg", className: "px-8" })}>
        Return to Homepage
      </Link>
    </div>
  );
}
