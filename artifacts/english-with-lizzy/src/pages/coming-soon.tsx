import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, CheckCircle2 } from "lucide-react";

interface ComingSoonProps {
  title?: string;
  description?: string;
  icon?: any;
}

export default function ComingSoon({ title = "Coming Soon", description = "We are working hard to bring you this feature.", icon: Icon = Sparkles }: ComingSoonProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 px-4 animate-in fade-in zoom-in duration-500">
      <Card className="w-full max-w-md border-border shadow-lg">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-serif font-bold text-foreground mb-2">
            {title}
          </CardTitle>
          <CardDescription className="text-base">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 pb-8 px-8 text-center space-y-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Enter your email to get notified when we launch.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                  type="email" 
                  placeholder="Your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background"
                  required
                />
                <Button type="submit" className="bg-secondary text-primary-foreground hover:bg-secondary/90 w-full sm:w-auto">
                  Notify Me
                </Button>
              </div>
            </form>
          ) : (
            <div className="bg-muted/50 p-6 rounded-xl border border-muted-border flex flex-col items-center">
              <CheckCircle2 className="h-10 w-10 text-secondary mb-3" />
              <h3 className="font-semibold text-lg text-foreground mb-1">You are on the list!</h3>
              <p className="text-sm text-muted-foreground">We will let you know as soon as {title.toLowerCase()} is ready.</p>
            </div>
          )}
          
          <div className="pt-4 border-t border-border">
            <Link href="/dashboard">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
