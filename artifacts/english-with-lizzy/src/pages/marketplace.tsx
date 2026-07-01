import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function Marketplace() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-12">
      <div className="inline-flex items-center justify-center p-6 bg-accent/10 rounded-full mb-8">
        <Sparkles className="h-12 w-12 text-accent" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
        Marketplace Coming Soon
      </h1>
      
      <p className="text-xl text-muted-foreground mb-8">
        We're building a vibrant community where you can share your best resources and discover premium content from other Lizzy AI educators.
      </p>

      <div className="bg-card border border-border rounded-xl p-8 shadow-sm w-full mb-8 text-left">
        <h3 className="font-semibold text-lg mb-4">What to expect:</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-secondary shrink-0" />
            <span className="text-muted-foreground">Monetize your most successful lesson plans and worksheets.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-secondary shrink-0" />
            <span className="text-muted-foreground">Access expert-curated content perfectly aligned with global standards.</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-secondary shrink-0" />
            <span className="text-muted-foreground">Earn Lizzy Coins to unlock premium features and artwork.</span>
          </li>
        </ul>
      </div>

      <Link href="/dashboard">
        <Button size="lg" variant="outline" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
    </div>
  );
}