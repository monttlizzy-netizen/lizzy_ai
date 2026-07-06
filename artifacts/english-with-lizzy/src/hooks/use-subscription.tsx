import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { BillingService, CheckoutService, PaymentProvider, PlaceholderPaymentProvider, SubscriptionPlanId, SubscriptionProfile, SubscriptionService } from "@/lib/subscription";

interface SubscriptionContextType {
  profile: SubscriptionProfile;
  isLoading: boolean;
  isStarter: boolean;
  isPro: boolean;
  remainingGenerations: number;
  billingStatus: string;
  renewalLabel: string;
  updateProfile: (profile: SubscriptionProfile) => void;
  refreshProfile: () => void;
  consumeGeneration: () => { allowed: boolean; remaining: number; unlimited: boolean; reason?: string; profile?: SubscriptionProfile };
  upgradePlan: (planId: SubscriptionPlanId) => SubscriptionProfile;
  cancelSubscription: () => SubscriptionProfile;
  startCheckout: (planId: SubscriptionPlanId) => Promise<unknown>;
  paymentProvider: PaymentProvider;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<SubscriptionProfile>(() => SubscriptionService.loadProfile());
  const [isLoading, setIsLoading] = useState(true);
  const paymentProvider = useMemo(() => new PlaceholderPaymentProvider(), []);

  useEffect(() => {
    setIsLoading(false);
    SubscriptionService.persistProfile(profile);
  }, [profile]);

  useEffect(() => {
    setProfile(SubscriptionService.loadProfile());
    setIsLoading(false);
  }, []);

  const refreshProfile = () => {
    setProfile(SubscriptionService.loadProfile());
  };

  const updateProfile = (nextProfile: SubscriptionProfile) => {
    setProfile(nextProfile);
    SubscriptionService.persistProfile(nextProfile);
  };

  const consumeGeneration = () => {
    const result = SubscriptionService.consumeAiGeneration(profile);
    if (result.profile) {
      updateProfile(result.profile);
    }
    return result;
  };

  const upgradePlan = (planId: SubscriptionPlanId) => {
    const nextProfile = SubscriptionService.upgradePlan(profile, planId);
    updateProfile(nextProfile);
    return nextProfile;
  };

  const cancelSubscription = () => {
    const nextProfile = SubscriptionService.cancelSubscription(profile);
    updateProfile(nextProfile);
    return nextProfile;
  };

  const startCheckout = async (planId: SubscriptionPlanId) => {
    return CheckoutService.startCheckout(planId);
  };

  const value = useMemo(() => ({
    profile,
    isLoading,
    isStarter: SubscriptionService.isStarter(profile),
    isPro: SubscriptionService.isPro(profile),
    remainingGenerations: SubscriptionService.getAiGenerationsRemaining(profile),
    billingStatus: BillingService.getBillingStatus(profile),
    renewalLabel: BillingService.getRenewalLabel(profile),
    updateProfile,
    refreshProfile,
    consumeGeneration,
    upgradePlan,
    cancelSubscription,
    startCheckout,
    paymentProvider,
  }), [profile, isLoading, paymentProvider]);

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error("useSubscription must be used within a SubscriptionProvider");
  }
  return context;
}
