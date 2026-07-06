import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Crown, Lock } from "lucide-react";
import { SubscriptionProfile, SubscriptionService } from "@/lib/subscription";
import { cn } from "@/lib/utils";

interface FeatureGateProps {
  profile: SubscriptionProfile;
  feature: "ai_generation" | "all_generators" | "all_templates" | "priority_processing" | "future_premium_features";
  children: ReactNode;
  fallback?: ReactNode;
  onUpgrade?: () => void;
}

export function FeatureGate({ profile, feature, children, fallback, onUpgrade }: FeatureGateProps) {
  const isAvailable = SubscriptionService.isFeatureAvailable(profile, feature);

  if (isAvailable) {
    return <>{children}</>;
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-dashed border-primary/30 bg-muted/30 p-4">
      <div className="absolute right-3 top-3 rounded-full bg-primary/10 p-2 text-primary">
        <Lock className="h-4 w-4" />
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="bg-primary/10 text-primary">Premium</Badge>
        <span className="text-sm font-medium text-foreground">Premium feature</span>
      </div>
      <div className="mt-3 text-sm text-muted-foreground">
        {fallback ?? "Upgrade to Teacher Pro to unlock this feature and keep building without limits."}
      </div>
      <Button onClick={onUpgrade} className="mt-4">
        <Crown className="mr-2 h-4 w-4" />
        Upgrade to Pro
      </Button>
    </div>
  );
}
