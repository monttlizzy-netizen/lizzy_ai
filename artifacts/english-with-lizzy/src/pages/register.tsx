import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { GraduationCap, ArrowRight, Sparkles } from "lucide-react";

export default function Register() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, name);
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-row-reverse">
      {/* Left side (visually right) - Brand/Marketing */}
      <div className="hidden lg:flex flex-1 bg-secondary text-primary-foreground p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-primary/90 mix-blend-multiply"></div>
        
        <div className="relative z-10 flex justify-end">
          <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold tracking-tight">
            <GraduationCap className="h-8 w-8 text-accent" />
            <span>English With Lizzy<span className="text-accent">™</span></span>
          </Link>
        </div>
        
        <div className="relative z-10 max-w-md ml-auto text-right">
          <div className="inline-flex items-center justify-center p-3 bg-accent/20 rounded-2xl mb-6">
            <Sparkles className="h-8 w-8 text-accent" />
          </div>
          <h1 className="text-4xl font-serif font-bold leading-tight mb-6">
            Join thousands of educators saving hours every week.
          </h1>
          <p className="text-lg text-primary-foreground/80 font-sans">
            Create high-quality, targeted English resources with AI designed specifically for pedagogy.
          </p>
        </div>
        
        <div className="relative z-10 text-sm text-primary-foreground/60 font-mono text-right">
          Empowering educators worldwide.
        </div>
      </div>

      {/* Right side (visually left) - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8 sm:p-12 relative">
        <div className="absolute top-8 left-8">
          <ThemeToggle />
        </div>
        
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-serif font-bold text-foreground">Create an account</h2>
            <p className="mt-2 text-muted-foreground">
              Start generating premium resources today
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  type="text" 
                  placeholder="Ms. Elizabeth" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-card h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="teacher@school.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-card h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-card h-12"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 text-base font-semibold group bg-secondary hover:bg-secondary/90 text-primary-foreground">
              Create Account
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:text-primary/80">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}