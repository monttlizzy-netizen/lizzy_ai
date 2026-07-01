import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - Brand/Marketing */}
      <div className="hidden lg:flex flex-1 bg-primary text-primary-foreground p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary/80 mix-blend-multiply"></div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold tracking-tight">
            <GraduationCap className="h-8 w-8 text-accent" />
            <span>English With Lizzy<span className="text-accent">™</span></span>
          </Link>
        </div>
        
        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-serif font-bold leading-tight mb-6">
            Welcome back to your teaching studio.
          </h1>
          <p className="text-lg text-primary-foreground/80 font-sans">
            Generate lesson plans, worksheets, and quizzes in seconds. Your classroom prep, elevated.
          </p>
        </div>
        
        <div className="relative z-10 text-sm text-primary-foreground/60 font-mono">
          © {new Date().getFullYear()} English With Lizzy. All rights reserved.
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 sm:p-12 relative">
        <div className="absolute top-8 right-8">
          <ThemeToggle />
        </div>
        
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-serif font-bold text-foreground">Sign in</h2>
            <p className="mt-2 text-muted-foreground">
              Continue your resource generation journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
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
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" className="text-sm font-medium text-secondary hover:text-secondary/80">
                    Forgot password?
                  </Link>
                </div>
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

            <Button type="submit" className="w-full h-12 text-base font-semibold group bg-primary hover:bg-primary/90">
              Sign In
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/register" className="font-semibold text-secondary hover:text-secondary/80">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}