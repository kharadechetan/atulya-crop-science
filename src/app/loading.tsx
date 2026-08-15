import { Sprout } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full animate-pulse">
          <Sprout className="h-10 w-10 text-primary animate-bounce" />
        </div>
        <h2 className="mt-6 text-xl font-heading font-medium text-foreground tracking-tight">
          Cultivating...
        </h2>
      </div>
    </div>
  );
}
