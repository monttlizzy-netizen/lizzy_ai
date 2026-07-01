import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GraduationCap, Sparkles, BookOpen, FileText, CheckCircle2, ChevronRight, Menu, Clock } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-secondary/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-xl font-serif font-bold tracking-tight text-primary">English With Lizzy<span className="text-accent">™</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="text-foreground hover:text-secondary transition-colors">Home</Link>
            <a href="#features" className="text-foreground/80 hover:text-secondary transition-colors">Features</a>
            <a href="#pricing" className="text-foreground/80 hover:text-secondary transition-colors">Pricing</a>
            <a href="#about" className="text-foreground/80 hover:text-secondary transition-colors">About</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login" className="text-sm font-medium text-foreground hover:text-secondary transition-colors">
              Log in
            </Link>
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">Main navigation links</SheetDescription>
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/" className="text-lg font-medium px-2 py-1">Home</Link>
                  <a href="#features" className="text-lg font-medium text-foreground/80 px-2 py-1">Features</a>
                  <a href="#pricing" className="text-lg font-medium text-foreground/80 px-2 py-1">Pricing</a>
                  <div className="h-px bg-border my-4" />
                  <Link href="/login">
                    <Button variant="outline" className="w-full justify-start h-12 text-base">Log in</Button>
                  </Link>
                  <Link href="/register">
                    <Button className="w-full justify-start h-12 text-base bg-primary">Sign up free</Button>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
          <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-top-left -z-10" />
          
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Sparkles className="h-4 w-4" />
              <span>The #1 AI assistant for English educators</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary tracking-tight mb-6 max-w-5xl mx-auto leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              Create Professional Teaching Resources in <span className="text-secondary relative whitespace-nowrap">
                Seconds
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 0" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Powered by Lizzy AI™ for teachers, tutors and homeschool educators. Stop typing. Start teaching.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-secondary hover:bg-secondary/90 text-primary-foreground rounded-full w-full sm:w-auto shadow-lg hover:shadow-xl transition-all group">
                  Get Started for Free
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full w-full sm:w-auto bg-background/50 backdrop-blur border-border/50 hover:bg-muted/50">
                  See How It Works
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Value Prop Section */}
        <section className="py-24 bg-card border-y border-border/40">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Reclaim Your Time</h3>
                <p className="text-muted-foreground leading-relaxed">What used to take 45 minutes now takes 45 seconds. Generate perfect lesson plans before your coffee gets cold.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-6">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Pedagogically Sound</h3>
                <p className="text-muted-foreground leading-relaxed">Trained on proven educational frameworks. Lizzy doesn't just write text, she structures effective learning experiences.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="mx-auto h-16 w-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Curriculum Aligned</h3>
                <p className="text-muted-foreground leading-relaxed">Built-in support for CAPS, Cambridge, ESL, and General English standards across all grade levels.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 relative">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">The Generator Suite</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Everything you need, beautifully generated.</h3>
              <p className="text-xl text-muted-foreground">Select your parameters, type a topic, and watch Lizzy craft professional-grade materials instantly.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "AI Lesson Planner", desc: "Structured objectives, step-by-step activities, timings, and teacher notes.", icon: BookOpen },
                { title: "AI Worksheet Generator", desc: "Targeted exercises, comprehension questions, and engaging activities.", icon: FileText },
                { title: "AI Reading Passages", desc: "Custom texts at exact CEFR levels about any topic imaginable.", icon: BookOpen },
                { title: "AI Quiz Generator", desc: "Multiple choice, short answer, and essay questions with answer keys.", icon: CheckCircle2 },
                { title: "AI Vocabulary Lists", desc: "Age-appropriate definitions, examples, and context sentences.", icon: FileText },
              ].map((feature, i) => (
                <div key={i} className="bg-card border border-border p-8 rounded-2xl hover:shadow-lg transition-all group">
                  <div className="h-12 w-12 bg-muted rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-6">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
              
              <div className="bg-primary p-8 rounded-2xl shadow-lg flex flex-col justify-center text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles className="h-24 w-24 text-white" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-white mb-4 relative z-10">And much more coming soon...</h4>
                <Link href="/register" className="relative z-10">
                  <Button variant="secondary" className="w-full font-semibold">Try it Free</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready to elevate your teaching?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10">Join thousands of educators who have transformed their lesson prep with English With Lizzy™.</p>
            <Link href="/register">
              <Button size="lg" className="h-14 px-10 text-lg font-semibold bg-accent hover:bg-accent/90 text-primary-foreground rounded-full shadow-xl">
                Create Your Free Account
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-serif font-bold text-lg">English With Lizzy<span className="text-accent">™</span></span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} English With Lizzy. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}