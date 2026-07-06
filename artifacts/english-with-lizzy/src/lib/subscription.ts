export type SubscriptionPlanId = "teacher_starter" | "teacher_pro_monthly" | "teacher_pro_yearly";
export type SubscriptionStatus = "active" | "inactive" | "canceled" | "trialing";
export type BillingInterval = "free" | "monthly" | "yearly";
export type FeatureKey = "ai_generation" | "all_generators" | "all_templates" | "priority_processing" | "future_premium_features";

export interface BillingModel {
  planId: SubscriptionPlanId;
  name: string;
  interval: BillingInterval;
  amount: number;
  currency: string;
  badge?: string;
  description: string;
}

export interface SubscriptionProfile {
  planId: SubscriptionPlanId;
  status: SubscriptionStatus;
  billingInterval: BillingInterval;
  aiGenerationsUsed: number;
  aiGenerationsLimit: number | null;
  unlimited: boolean;
  currentPeriodEnd: string | null;
  provider: "local" | "lemon-squeezy" | "paypal";
  lastUpdatedAt: string;
}

export interface CheckoutSession {
  id: string;
  provider: string;
  planId: SubscriptionPlanId;
  url: string;
  status: "pending" | "complete";
}

export interface Invoice {
  id: string;
  planId: SubscriptionPlanId;
  amount: number;
  currency: string;
  status: "paid" | "pending" | "void";
  issuedAt: string;
}

export interface AiGenerationResult {
  allowed: boolean;
  remaining: number;
  unlimited: boolean;
  reason?: "limit_reached" | "pro_plan" | "free_plan";
  profile?: SubscriptionProfile;
}

export const SUBSCRIPTION_STORAGE_KEY = "lizzy_subscription_profile";

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlanId, BillingModel> = {
  teacher_starter: {
    planId: "teacher_starter",
    name: "Teacher Starter",
    interval: "free",
    amount: 0,
    currency: "USD",
    description: "Perfect for exploring English With Lizzy™.",
  },
  teacher_pro_monthly: {
    planId: "teacher_pro_monthly",
    name: "Teacher Pro Monthly",
    interval: "monthly",
    amount: 12,
    currency: "USD",
    badge: "Most Popular",
    description: "Unlimited generations and every premium generator.",
  },
  teacher_pro_yearly: {
    planId: "teacher_pro_yearly",
    name: "Teacher Pro Yearly",
    interval: "yearly",
    amount: 96,
    currency: "USD",
    badge: "Best Value",
    description: "All Pro features with annual savings.",
  },
};

export const FREE_GENERATION_LIMIT = 2;

export class SubscriptionService {
  static getDefaultProfile(): SubscriptionProfile {
    return {
      planId: "teacher_starter",
      status: "active",
      billingInterval: "free",
      aiGenerationsUsed: 0,
      aiGenerationsLimit: FREE_GENERATION_LIMIT,
      unlimited: false,
      currentPeriodEnd: null,
      provider: "local",
      lastUpdatedAt: new Date().toISOString(),
    };
  }

  static loadProfile(storageKey = SUBSCRIPTION_STORAGE_KEY): SubscriptionProfile {
    if (typeof window === "undefined") {
      return this.getDefaultProfile();
    }

    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        return this.getDefaultProfile();
      }

      const parsed = JSON.parse(raw) as SubscriptionProfile;
      return {
        ...this.getDefaultProfile(),
        ...parsed,
      };
    } catch (error) {
      console.error("Failed to load subscription profile", error);
      return this.getDefaultProfile();
    }
  }

  static persistProfile(profile: SubscriptionProfile, storageKey = SUBSCRIPTION_STORAGE_KEY) {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(profile));
  }

  static getPlanMeta(planId: SubscriptionPlanId) {
    return SUBSCRIPTION_PLANS[planId];
  }

  static isStarter(profile: SubscriptionProfile) {
    return profile.planId === "teacher_starter";
  }

  static isPro(profile: SubscriptionProfile) {
    return profile.planId === "teacher_pro_monthly" || profile.planId === "teacher_pro_yearly";
  }

  static canUseAiGeneration(profile: SubscriptionProfile): boolean {
    if (profile.unlimited || profile.planId === "teacher_pro_monthly" || profile.planId === "teacher_pro_yearly") {
      return true;
    }

    return (profile.aiGenerationsLimit ?? 0) > profile.aiGenerationsUsed;
  }

  static getAiGenerationsRemaining(profile: SubscriptionProfile): number {
    if (profile.unlimited) {
      return Number.POSITIVE_INFINITY;
    }

    if (profile.aiGenerationsLimit === null) {
      return Number.POSITIVE_INFINITY;
    }

    return Math.max(0, profile.aiGenerationsLimit - profile.aiGenerationsUsed);
  }

  static consumeAiGeneration(profile: SubscriptionProfile): AiGenerationResult {
    if (profile.unlimited || profile.planId === "teacher_pro_monthly" || profile.planId === "teacher_pro_yearly") {
      return {
        allowed: true,
        remaining: Number.POSITIVE_INFINITY,
        unlimited: true,
        reason: "pro_plan",
      };
    }

    const remainingBefore = this.getAiGenerationsRemaining(profile);
    if (remainingBefore <= 0) {
      return {
        allowed: false,
        remaining: 0,
        unlimited: false,
        reason: "limit_reached",
      };
    }

    const nextProfile: SubscriptionProfile = {
      ...profile,
      aiGenerationsUsed: profile.aiGenerationsUsed + 1,
      lastUpdatedAt: new Date().toISOString(),
    };

    return {
      allowed: true,
      remaining: this.getAiGenerationsRemaining(nextProfile),
      unlimited: false,
      reason: "free_plan",
      profile: nextProfile,
    };
  }

  static upgradePlan(profile: SubscriptionProfile, planId: SubscriptionPlanId): SubscriptionProfile {
    const plan = this.getPlanMeta(planId);
    const isPro = planId === "teacher_pro_monthly" || planId === "teacher_pro_yearly";

    return {
      ...profile,
      planId,
      status: "active",
      billingInterval: plan.interval,
      aiGenerationsLimit: isPro ? null : FREE_GENERATION_LIMIT,
      unlimited: isPro,
      currentPeriodEnd: isPro ? new Date(Date.now() + (plan.interval === "yearly" ? 365 : 30) * 24 * 60 * 60 * 1000).toISOString() : null,
      provider: "local",
      lastUpdatedAt: new Date().toISOString(),
    };
  }

  static cancelSubscription(profile: SubscriptionProfile): SubscriptionProfile {
    return {
      ...profile,
      status: "canceled",
      currentPeriodEnd: null,
      lastUpdatedAt: new Date().toISOString(),
    };
  }

  static isFeatureAvailable(profile: SubscriptionProfile, feature: FeatureKey): boolean {
    if (this.isPro(profile) || profile.unlimited) {
      return true;
    }

    const starterBlockedFeatures: FeatureKey[] = ["all_generators", "all_templates", "priority_processing", "future_premium_features"];
    return !starterBlockedFeatures.includes(feature);
  }

  static validateSubscription(profile: SubscriptionProfile) {
    return {
      isValid: profile.status === "active" || profile.status === "trialing",
      isStarter: this.isStarter(profile),
      isPro: this.isPro(profile),
      canUseAiGeneration: this.canUseAiGeneration(profile),
      remainingGenerations: this.getAiGenerationsRemaining(profile),
    };
  }

  static async createCheckoutSession(planId: SubscriptionPlanId): Promise<CheckoutSession> {
    const plan = this.getPlanMeta(planId);

    return {
      id: `checkout-${planId}-${Date.now()}`,
      provider: "local",
      planId,
      url: `/upgrade?plan=${planId}`,
      status: "pending",
    };
  }

  static async getInvoices(): Promise<Invoice[]> {
    return [
      {
        id: "inv-placeholder-001",
        planId: "teacher_pro_monthly",
        amount: 12,
        currency: "USD",
        status: "pending",
        issuedAt: new Date().toISOString(),
      },
    ];
  }
}

export class BillingService {
  static getBillingStatus(profile: SubscriptionProfile) {
    if (profile.planId === "teacher_starter") {
      return "Free plan";
    }

    return profile.status === "canceled" ? "Canceled" : "Active";
  }

  static getRenewalLabel(profile: SubscriptionProfile) {
    if (profile.planId === "teacher_starter") {
      return "No renewal needed";
    }

    if (!profile.currentPeriodEnd) {
      return "Renewal placeholder — payment provider to be connected";
    }

    return `Renews ${new Date(profile.currentPeriodEnd).toLocaleDateString()}`;
  }
}

export class CheckoutService {
  static async startCheckout(planId: SubscriptionPlanId) {
    return SubscriptionService.createCheckoutSession(planId);
  }
}

export abstract class PaymentProvider {
  abstract readonly name: string;
  abstract readonly isConfigured: boolean;
  abstract createCheckout(planId: SubscriptionPlanId): Promise<CheckoutSession>;
}

export class PlaceholderPaymentProvider extends PaymentProvider {
  readonly name = "Local placeholder";
  readonly isConfigured = false;

  async createCheckout(planId: SubscriptionPlanId): Promise<CheckoutSession> {
    return SubscriptionService.createCheckoutSession(planId);
  }
}
