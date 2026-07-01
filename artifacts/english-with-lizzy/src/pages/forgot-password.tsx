import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { GraduationCap, ArrowLeft, MailCheck } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative">
      <div className="absolute top-8 right-8">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold tracking-tight">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span>English With Lizzy<span className="text-accent">™</span></span>
          </Link>
        </div>

        <div className="bg-card p-8 rounded-2xl shadow-xl border border-border">
          {!submitted ? (
            <>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-serif font-bold text-foreground">Reset password</h2>
                <p className="mt-2 text-muted-foreground text-sm">
                  Enter your email and we'll send you instructions to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="teacher@school.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12"
                  />
                </div>

                <Button type="submit" className="w-full h-12 text-base font-semibold">
                  Send Reset Link
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center space-y-6 py-6">
              <div className="mx-auto w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center">
                <MailCheck className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Check your email</h2>
                <p className="text-muted-foreground text-sm">
                  We've sent a password reset link to <span className="font-semibold text-foreground">{email}</span>.
                </p>
              </div>
              <Button variant="outline" className="w-full h-12" onClick={() => setSubmitted(false)}>
                Try another email
              </Button>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          <Link href="/login" className="font-semibold text-primary hover:text-primary/80 inline-flex items-center">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}