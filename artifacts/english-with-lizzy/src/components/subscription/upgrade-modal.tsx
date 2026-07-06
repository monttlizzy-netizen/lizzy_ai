import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Sparkles, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { BillingInterval, SubscriptionPlanId, SUBSCRIPTION_PLANS, SubscriptionService } from "@/lib/subscription";

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPlan?: SubscriptionPlanId;
  onSelectPlan?: (planId: SubscriptionPlanId) => void;
}

const intervalStyles: Record<BillingInterval, string> = {
  free: "bg-muted/50 text-muted-foreground",
  monthly: "bg-primary/10 text-primary",
  yearly: "bg-accent/10 text-accent",
};

export function UpgradeModal({ open, onOpenChange, defaultPlan = "teacher_pro_monthly", onSelectPlan }: UpgradeModalProps) {
  const [billingInterval, setBillingInterval] = useState<BillingInterval>("monthly");
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlanId>(defaultPlan);

  useEffect(() => {
    setSelectedPlan(defaultPlan);
  }, [defaultPlan, open]);

  const handlePlanSelect = async (planId: SubscriptionPlanId) => {
    setSelectedPlan(planId);
    if (onSelectPlan) {
      onSelectPlan(planId);
    }
    const session = await SubscriptionService.createCheckoutSession(planId);
    window.location.assign(session.url);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl overflow-hidden border-border/70 bg-background/95 p-0">
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/10 p-6 sm:p-8">
          <DialogHeader>
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4" />
              Upgrade your teaching workflow
            </div>
            <DialogTitle className="mt-4 text-3xl font-serif text-foreground">Choose your Teacher Pro plan</DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
              Unlock unlimited AI generations, every generator, and premium templates with a polished upgrade experience.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {(["monthly", "yearly"] as BillingInterval[]).map((interval) => (
              <Button
                key={interval}
                variant={billingInterval === interval ? "default" : "outline"}
                className={cn("rounded-full", billingInterval === interval && "bg-primary text-primary-foreground")}
                onClick={() => {
                  setBillingInterval(interval);
                  setSelectedPlan(interval === "yearly" ? "teacher_pro_yearly" : "teacher_pro_monthly");
                }}
              >
                {interval === "yearly" ? "Yearly" : "Monthly"}
              </Button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {Object.values(SUBSCRIPTION_PLANS)
              .filter((plan) => plan.planId !== "teacher_starter")
              .map((plan) => {
                const isSelected = selectedPlan === plan.planId;
                const isYearly = plan.interval === "yearly";
                return (
                  <div
                    key={plan.planId}
                    className={cn(
                      "relative rounded-2xl border bg-card p-6 shadow-sm transition-all",
                      isSelected ? "border-primary shadow-lg ring-2 ring-primary/20" : "border-border hover:border-primary/30"
                    )}
                  >
                    {plan.badge && (
                      <Badge className="absolute right-4 top-4 bg-accent text-accent-foreground">{plan.badge}</Badge>
                    )}
                    <div className="flex items-center gap-2 text-primary">
                      <Crown className="h-5 w-5" />
                      <h3 className="text-xl font-semibold">{plan.name}</h3>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
                    <div className="mt-5 flex items-end gap-2">
                      <span className="text-4xl font-bold text-foreground">${plan.amount}</span>
                      <span className="pb-1 text-sm text-muted-foreground">/{isYearly ? "year" : "month"}</span>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <span className={cn("rounded-full px-2 py-1 text-xs font-semibold", intervalStyles[plan.interval])}>
                        {plan.interval === "yearly" ? "Best Value" : "Flexible"}
                      </span>
                      <span>{isYearly ? "Save 20% compared to monthly" : "Cancel anytime"}</span>
                    </div>
                    <ul className="mt-6 space-y-3 text-sm">
                      <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-secondary" /> Unlimited generations</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-secondary" /> Full generator access</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-secondary" /> Premium templates and priority processing</li>
                    </ul>
                    <Button className="mt-6 w-full" onClick={() => handlePlanSelect(plan.planId)}>
                      {isSelected ? "Selected" : `Choose ${plan.name}`}
                    </Button>
                  </div>
                );
              })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
