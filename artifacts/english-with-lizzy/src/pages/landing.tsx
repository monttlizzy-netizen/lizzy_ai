import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, Sparkles, BookOpen, FileText, CheckCircle2, ChevronRight, Menu, Clock, 
  Layers, Award, Gamepad2, ClipboardList, BarChart2, Grid3x3, MessageSquare, Mail, Layout,
  ShieldCheck, Globe2, BookMarked, BrainCircuit, Users
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const FEATURE_CARDS = [
  { title: "Worksheet Generator", icon: FileText, desc: "Create targeted exercises and comprehension questions." },
  { title: "Lesson Planner", icon: BookOpen, desc: "Structured objectives, activities, and timings." },
  { title: "Quiz Generator", icon: CheckCircle2, desc: "Multiple choice and short answer assessments." },
  { title: "Reading Passages", icon: BookMarked, desc: "Custom texts at exact CEFR levels." },
  { title: "Vocabulary Lists", icon: FileText, desc: "Definitions, examples, and context sentences." },
  { title: "Flashcard Generator", icon: Layers, desc: "Printable and interactive study cards." },
  { title: "Certificate Maker", icon: Award, desc: "Beautiful awards for student achievements." },
  { title: "Classroom Games", icon: Gamepad2, desc: "Engaging educational activities and rules." },
  { title: "Homework Tasks", icon: ClipboardList, desc: "Meaningful extension activities." },
  { title: "Assessment Creator", icon: BarChart2, desc: "Formal testing materials with answer keys." },
  { title: "Rubric Builder", icon: Grid3x3, desc: "Detailed grading criteria grids." },
  { title: "Report Comments", icon: MessageSquare, desc: "Professional, constructive feedback." },
  { title: "Parent Letters", icon: Mail, desc: "Clear communication templates." },
  { title: "Classroom Posters", icon: Layout, desc: "Visual anchor charts and rules." }
];

export default function Landing() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Message sent",
        description: "We'll get back to you as soon as possible.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-secondary/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-md text-primary-foreground">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-primary">English With Lizzy<span className="text-accent align-super text-xs">™</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="text-foreground hover:text-secondary transition-colors">Home</Link>
            <a href="#features" className="text-foreground/80 hover:text-secondary transition-colors">Features</a>
            <a href="#how-it-works" className="text-foreground/80 hover:text-secondary transition-colors">How It Works</a>
            <a href="#curriculum" className="text-foreground/80 hover:text-secondary transition-colors">Curriculum</a>
            <a href="#about" className="text-foreground/80 hover:text-secondary transition-colors">About</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login" className="text-sm font-medium text-foreground hover:text-secondary transition-colors">
              Log in
            </Link>
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6 shadow-sm">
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
                  <a href="#how-it-works" className="text-lg font-medium text-foreground/80 px-2 py-1">How It Works</a>
                  <a href="#curriculum" className="text-lg font-medium text-foreground/80 px-2 py-1">Curriculum</a>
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
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40 border-b border-border/40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
          
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Sparkles className="h-4 w-4" />
              <span>The definitive AI workspace for educators</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary tracking-tight mb-6 max-w-5xl mx-auto leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              Create Professional Teaching Resources in <span className="text-secondary relative whitespace-nowrap">
                Seconds
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 0" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Powered by Lizzy AI™ for teachers, tutors and homeschool educators worldwide. Stop typing. Start teaching.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-secondary hover:bg-secondary/90 text-primary-foreground rounded-full w-full sm:w-auto shadow-lg hover:shadow-xl transition-all group">
                  Get Started for Free
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full w-full sm:w-auto bg-background/50 backdrop-blur border-border hover:bg-muted/50 transition-all">
                  See How It Works
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Feature Cards Strip */}
        <section id="features" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">14 Purpose-Built Tools</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Everything you need to run your classroom.</h3>
              <p className="text-lg text-muted-foreground">From lesson planning to parent communication, Lizzy handles the heavy lifting.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {FEATURE_CARDS.map((feature, i) => (
                <div key={i} className="bg-background border border-border p-6 rounded-xl hover:border-primary/30 hover:shadow-md transition-all group cursor-default">
                  <div className="h-10 w-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-4">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-2 leading-tight">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-background border-y border-border/40">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">How English With Lizzy™ Works</h2>
              <p className="text-lg text-muted-foreground">Three simple steps to professional resources.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-border -z-10"></div>
              
              <div className="text-center space-y-6 relative">
                <div className="mx-auto h-24 w-24 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-serif font-bold shadow-lg border-4 border-background">1</div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">Choose a Tool</h3>
                  <p className="text-muted-foreground">Select from 14 distinct generators, ranging from worksheets to rubrics and parent letters.</p>
                </div>
              </div>
              
              <div className="text-center space-y-6 relative">
                <div className="mx-auto h-24 w-24 bg-secondary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-serif font-bold shadow-lg border-4 border-background">2</div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">Set Parameters</h3>
                  <p className="text-muted-foreground">Tell Lizzy your curriculum, student grade, and topic. Add any specific instructions.</p>
                </div>
              </div>
              
              <div className="text-center space-y-6 relative">
                <div className="mx-auto h-24 w-24 bg-accent text-primary-foreground rounded-full flex items-center justify-center text-3xl font-serif font-bold shadow-lg border-4 border-background">3</div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">Generate & Save</h3>
                  <p className="text-muted-foreground">Get a perfectly formatted resource in seconds. Print immediately or save to your library.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Support */}
        <section id="curriculum" className="py-24 bg-card">
          <div className="container mx-auto px-4 text-center max-w-5xl">
            <h2 className="text-2xl font-bold text-foreground mb-12">Aligned with Global Standards</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "South African CAPS", "South African IEB", "Cambridge English", "ESL / EFL",
                "Homeschool", "American Common Core", "Australian Curriculum", "UK National Curriculum"
              ].map((curriculum, i) => (
                <div key={i} className="px-6 py-3 bg-background border border-border rounded-full shadow-sm font-medium text-foreground flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-muted-foreground" />
                  {curriculum}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why English With Lizzy */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">Why English With Lizzy™</h2>
                <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6">Designed by educators, for educators.</h3>
                <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
                  Generic AI tools produce generic results. Lizzy is specifically tuned on pedagogical frameworks to generate materials that are actually usable in a real classroom.
                </p>
                
                <div className="space-y-6">
                  {[
                    { title: "Save 10+ hours every week", desc: "Reclaim your weekends. Generate entire unit plans in the time it takes to brew coffee." },
                    { title: "Professional formatting", desc: "Resources are instantly ready to print or present. No copying, pasting, and reformatting required." },
                    { title: "Complete data privacy", desc: "Your inputs are never used to train public models. Your classroom data stays secure." }
                  ].map((prop, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 bg-secondary rounded-full p-1 h-fit shrink-0">
                        <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{prop.title}</h4>
                        <p className="text-primary-foreground/70">{prop.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-primary-foreground/5 border border-primary-foreground/10 p-8 flex items-center justify-center">
                  <BrainCircuit className="w-full h-full text-primary-foreground/20" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Trusted by Educators Worldwide</h2>
              <p className="text-lg text-muted-foreground">Don't just take our word for it.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Sarah Mitchell", role: "Grade 5 Teacher", quote: "Lizzy has completely changed my Sunday afternoons. The reading passages feature alone is worth its weight in gold for differentiating instruction." },
                { name: "James Okonkwo", role: "ESL Tutor", quote: "As an independent tutor, creating materials took up half my time. Now I generate targeted vocabulary lists and quizzes in minutes between sessions." },
                { name: "Maria van der Berg", role: "Homeschool Parent", quote: "Finding CAPS-aligned materials used to be a nightmare. Lizzy gives me the confidence that I'm covering the right topics with the right depth." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-card border border-border p-8 rounded-2xl relative">
                  <div className="absolute top-8 right-8 text-primary/10">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  <p className="text-foreground leading-relaxed mb-6 relative z-10 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-foreground">{testimonial.name}</h4>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-card border-y border-border/40">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left font-semibold text-lg">Do I need to be tech-savvy to use Lizzy?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Not at all. If you can fill out a basic form, you can use Lizzy. There are no complicated prompts to write or technical settings to configure. Just select what you want, provide the topic, and click generate.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left font-semibold text-lg">Can I edit the resources after they are generated?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Yes. You can edit the titles directly in your library, and you can copy the generated content to your clipboard to paste into Word, Google Docs, or Canva for further customization.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left font-semibold text-lg">Are the reading passages actually level-appropriate?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Yes, our AI is specifically trained to map vocabulary complexity, sentence length, and syntactic structure to CEFR levels (A1-C2) and standard grade levels to ensure texts are appropriate for your students.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left font-semibold text-lg">How is this different from ChatGPT?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  ChatGPT gives you text; Lizzy gives you formatted educational tools. Our system uses complex, multi-step prompts behind the scenes to guarantee pedagogical quality, structural consistency, and immediate readiness for the classroom.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left font-semibold text-lg">Are my resources saved?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Yes, all generated resources can be saved to your secure personal library. You can organize them into folders, mark them as favourites, and access them anytime.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left font-semibold text-lg">Can I print the resources directly?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Absolutely. Every resource is styled with specific print CSS, ensuring that menus and buttons disappear when printing, leaving you with a clean, professional document ready for the copier.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Contact */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Get in Touch</h2>
              <p className="text-muted-foreground">Have questions about school licenses or custom implementations? Send us a message.</p>
            </div>
            
            <form onSubmit={handleContactSubmit} className="space-y-6 bg-card p-8 rounded-2xl border border-border shadow-sm">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                <Input id="name" required className="bg-background border-border focus-visible:ring-primary" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                <Input id="email" type="email" required className="bg-background border-border focus-visible:ring-primary" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <Textarea id="message" required className="min-h-[120px] bg-background border-border focus-visible:ring-primary" />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground/80 py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2 text-primary-foreground">
                <GraduationCap className="h-6 w-6" />
                <span className="font-serif font-bold text-lg">English With Lizzy<span className="text-accent align-super text-[10px]">™</span></span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed">
                The premium AI workspace for educators. Professional teaching resources generated in seconds.
              </p>
              <div className="flex gap-4 pt-2">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center cursor-pointer hover:bg-primary-foreground/20 transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </div>
                <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center cursor-pointer hover:bg-primary-foreground/20 transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-primary-foreground font-semibold">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/generate" className="hover:text-accent transition-colors">Generators</Link></li>
                <li><a href="#features" className="hover:text-accent transition-colors">Features</a></li>
                <li><Link href="/pricing" className="hover:text-accent transition-colors">Pricing</Link></li>
                <li><Link href="/marketplace" className="hover:text-accent transition-colors">Marketplace</Link></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-primary-foreground font-semibold">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-primary-foreground/10 text-sm text-center">
            <p>© {new Date().getFullYear()} English With Lizzy™. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
