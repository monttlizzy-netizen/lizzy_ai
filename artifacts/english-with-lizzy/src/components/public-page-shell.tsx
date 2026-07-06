import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { GraduationCap, Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Marketplace", href: "/marketplace" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Marketplace", href: "/marketplace" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Refund Policy", href: "/refunds" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Status", href: "/status" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Acceptable Use", href: "/acceptable-use" },
      { label: "AI Disclaimer", href: "/ai-disclaimer" },
    ],
  },
];

export function PublicPageShell({
  children,
  title,
  description,
}: {
  children: ReactNode;
  title: string;
  description: string;
}) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-primary">
            <div className="rounded-lg bg-primary p-1.5 text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span>English With Lizzy</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors hover:text-secondary",
                  location === item.href ? "text-secondary" : "text-foreground/80",
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/register" className="hidden sm:block">
              <Button size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[290px]">
                  <SheetTitle className="sr-only">Mobile navigation</SheetTitle>
                  <SheetDescription className="sr-only">Quick links for the public site.</SheetDescription>
                  <nav className="mt-8 flex flex-col gap-3">
                    {navigationItems.map((item) => (
                      <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-base font-medium hover:bg-muted">
                        {item.name}
                      </Link>
                    ))}
                    <Link href="/register">
                      <Button className="mt-4 w-full justify-between rounded-full bg-primary text-primary-foreground">
                        Create account
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-border/40 bg-gradient-to-b from-primary/5 via-background to-background">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-secondary">English With Lizzy</p>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{title}</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">{description}</p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">{children}</div>
      </main>

      <footer className="border-t border-border/40 bg-primary py-16 text-primary-foreground/90">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
          <div className="max-w-md space-y-4">
            <div className="flex items-center gap-2 text-primary-foreground">
              <GraduationCap className="h-6 w-6" />
              <span className="text-lg font-semibold">English With Lizzy</span>
            </div>
            <p className="text-sm leading-7 text-primary-foreground/80">
              Premium teaching resources, classroom-ready generators, and a marketplace designed for modern educators.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">{column.title}</h3>
              <ul className="space-y-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
