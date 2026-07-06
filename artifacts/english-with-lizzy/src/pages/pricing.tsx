import { PublicPageShell } from "@/components/public-page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Explore the core tools and create your first resources.",
    features: ["2 AI generations", "Core generators", "Basic library access"],
    featured: false,
  },
  {
    name: "Pro",
    price: "$12/mo",
    description: "For teachers who want unlimited generation and premium workflows.",
    features: ["Unlimited AI generations", "All generators", "Marketplace access", "Priority support"],
    featured: true,
  },
  {
    name: "Team",
    price: "Custom",
    description: "Shared planning, collaboration, and institution-wide access.",
    features: ["Multiple educator seats", "Group workspaces", "Admin controls", "Dedicated onboarding"],
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <PublicPageShell
      title="Simple pricing for every teaching context"
      description="Choose a plan that fits your classroom, tutoring practice, or institution. Every tier is designed to grow with your needs."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.featured ? "border-primary shadow-lg" : "border-border/70"}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{plan.name}</CardTitle>
                {plan.featured ? <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Most popular</span> : null}
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-4xl font-semibold text-foreground">{plan.price}</div>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Link href="/register" className="w-full">
                <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {plan.name === "Free" ? "Start free" : "Choose plan"}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </PublicPageShell>
  );
}
