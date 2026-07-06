import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, X } from "lucide-react";
import { SubscriptionPlanId, SUBSCRIPTION_PLANS } from "@/lib/subscription";
import { cn } from "@/lib/utils";

interface PricingCardsProps {
  selectedPlan?: SubscriptionPlanId;
  onSelectPlan?: (planId: SubscriptionPlanId) => void;
  currentPlan?: SubscriptionPlanId;
}

const STARTER_FEATURES = [
  "2 lifetime AI generations",
  "Reading Passages",
  "Worksheets",
  "Vocabulary Lists",
  "Save Resources",
  "Dashboard",
  "PDF Export (Watermarked)",
];

const STARTER_UNAVAILABLE = [
  "Lesson Plans",
  "Quizzes",
  "Certificates",
  "DOCX Export",
  "Priority AI",
  "Future premium AI features",
];

const PRO_FEATURES = [
  "Unlimited AI generations",
  "Every generator",
  "All worksheet types",
  "Premium templates",
  "Priority processing",
  "Future premium features",
];

export function PricingCards({ selectedPlan, onSelectPlan, currentPlan }: PricingCardsProps) {
  const starterPlan = SUBSCRIPTION_PLANS.teacher_starter;
  const monthlyPlan = SUBSCRIPTION_PLANS.teacher_pro_monthly;
  const yearlyPlan = SUBSCRIPTION_PLANS.teacher_pro_yearly;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="flex flex-col border-border bg-card shadow-sm">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-2xl font-serif">{starterPlan.name}</CardTitle>
            <Badge variant="outline" className="bg-muted/50">Free Forever</Badge>
          </div>
          <CardDescription>{starterPlan.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 space-y-6">
          <ul className="space-y-3 text-sm">
            {STARTER_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-secondary" /> {feature}</li>
            ))}
          </ul>
          <Separator />
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Unavailable</p>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {STARTER_UNAVAILABLE.map((feature) => (
                <li key={feature} className="flex items-start gap-2"><X className="mt-0.5 h-4 w-4" /> {feature}</li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full" disabled={currentPlan === "teacher_starter"}>Current Plan</Button>
        </CardFooter>
      </Card>

      <Card className={cn("relative flex flex-col overflow-hidden border-accent/30 bg-card shadow-lg", selectedPlan === "teacher_pro_monthly" && "ring-2 ring-primary/20") }>
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent to-secondary" />
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-2xl font-serif">{monthlyPlan.name}</CardTitle>
            <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
          </div>
          <CardDescription>{monthlyPlan.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="mb-5 flex items-end gap-2">
            <span className="text-4xl font-bold text-foreground">${monthlyPlan.amount}</span>
            <span className="pb-1 text-sm text-muted-foreground">/month</span>
          </div>
          <ul className="space-y-3 text-sm">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-secondary" /> {feature}</li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={() => onSelectPlan?.("teacher_pro_monthly")}>{currentPlan === "teacher_pro_monthly" ? "Current Plan" : "Upgrade to Monthly"}</Button>
        </CardFooter>
      </Card>

      <Card className={cn("relative flex flex-col overflow-hidden border-accent/30 bg-card shadow-lg", selectedPlan === "teacher_pro_yearly" && "ring-2 ring-primary/20") }>
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-accent" />
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-2xl font-serif">{yearlyPlan.name}</CardTitle>
            <Badge className="bg-primary text-primary-foreground">Best Value</Badge>
          </div>
          <CardDescription>{yearlyPlan.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="mb-5 flex items-end gap-2">
            <span className="text-4xl font-bold text-foreground">${yearlyPlan.amount}</span>
            <span className="pb-1 text-sm text-muted-foreground">/year</span>
          </div>
          <ul className="space-y-3 text-sm">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-secondary" /> {feature}</li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={() => onSelectPlan?.("teacher_pro_yearly")}>{currentPlan === "teacher_pro_yearly" ? "Current Plan" : "Upgrade to Yearly"}</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
