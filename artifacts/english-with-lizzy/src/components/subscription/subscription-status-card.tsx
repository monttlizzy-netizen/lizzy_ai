import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Crown, Sparkles, Zap } from "lucide-react";
import { BillingService, SubscriptionProfile, SubscriptionService } from "@/lib/subscription";

interface SubscriptionStatusCardProps {
  profile: SubscriptionProfile;
  onUpgrade?: () => void;
}

export function SubscriptionStatusCard({ profile, onUpgrade }: SubscriptionStatusCardProps) {
  const isPro = SubscriptionService.isPro(profile);
  const remaining = SubscriptionService.getAiGenerationsRemaining(profile);

  return (
    <Card className="border-border bg-gradient-to-br from-primary/10 via-background to-accent/10 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-xl font-serif">Subscription</CardTitle>
          <Badge variant={isPro ? "default" : "outline"} className={isPro ? "bg-primary text-primary-foreground" : "bg-muted/60"}>
            {isPro ? "Teacher Pro" : "Teacher Starter"}
          </Badge>
        </div>
        <CardDescription>Manage usage, feature access, and upgrade options.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-xl border border-border/70 bg-background/70 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Billing status</span>
            <span className="font-semibold text-foreground">{BillingService.getBillingStatus(profile)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">AI generations remaining</span>
            <span className="font-semibold text-foreground">{Number.isFinite(remaining) ? remaining : "Unlimited"}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Renewal</span>
            <span className="font-semibold text-foreground">{BillingService.getRenewalLabel(profile)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/10 p-3 text-sm text-accent-foreground">
          <Zap className="h-4 w-4" />
          <span>{isPro ? "Unlimited AI generation and all premium tools are active." : "Your free generation allowance is still available."}</span>
        </div>
      </CardContent>
      {!isPro && (
        <CardFooter>
          <Button onClick={onUpgrade} className="w-full">
            <Crown className="mr-2 h-4 w-4" />
            Upgrade to Pro
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
