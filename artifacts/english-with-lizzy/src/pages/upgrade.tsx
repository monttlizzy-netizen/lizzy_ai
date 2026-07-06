import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/hooks/use-subscription";
import { PricingCards } from "@/components/subscription/pricing-cards";
import { UpgradeModal } from "@/components/subscription/upgrade-modal";
import {
  BrainCircuit,
  CheckCircle2,
  Clock,
  Globe2,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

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
  "Word Searches",
  "Crosswords",
  "Certificates",
  "DOCX Export",
  "ESL Adventure Box™",
  "Priority AI",
];

const PRO_FEATURES = [
  "Unlimited AI generations",
  "Reading Passages",
  "Worksheets",
  "Vocabulary Lists",
  "Lesson Plans",
  "Quizzes",
  "Word Searches",
  "Crosswords",
  "Certificates",
  "DOCX Export",
  "Watermark-Free PDF",
  "Resource History",
  "Save Favourites",
  "Priority AI",
  "ESL Adventure Box™",
  "Future premium AI features",
];

const COMPARISON_ROWS: {
  feature: string;
  starter: boolean | string;
  pro: boolean | string;
}[] = [
  { feature: "AI Generations", starter: "2 lifetime", pro: "Unlimited" },
  { feature: "Reading Passages", starter: true, pro: true },
  { feature: "Worksheets", starter: true, pro: true },
  { feature: "Vocabulary Lists", starter: true, pro: true },
  { feature: "Lesson Plans", starter: false, pro: true },
  { feature: "Quizzes", starter: false, pro: true },
  { feature: "Word Searches", starter: false, pro: true },
  { feature: "Crosswords", starter: false, pro: true },
  { feature: "Certificates", starter: false, pro: true },
  { feature: "DOCX Export", starter: false, pro: true },
  { feature: "Watermark-Free PDFs", starter: false, pro: true },
  { feature: "Save Favourites", starter: false, pro: true },
  { feature: "Priority AI", starter: false, pro: true },
  { feature: "ESL Adventure Box™", starter: false, pro: true },
];

const WHY_UPGRADE = [
  {
    title: "Save Hours Every Week",
    description:
      "Generate classroom-ready resources in seconds instead of spending evenings planning and formatting.",
    icon: Clock,
  },
  {
    title: "Curriculum Aligned",
    description:
      "Resources mapped to CAPS, Cambridge, Common Core, and global ESL standards you already teach.",
    icon: Globe2,
  },
  {
    title: "Powered by Lizzy AI™",
    description:
      "Purpose-built pedagogical AI that produces structured, printable materials—not generic text.",
    icon: BrainCircuit,
  },
  {
    title: "Built for Teachers Worldwide",
    description:
      "Designed by educators for classrooms, tutoring sessions, and homeschool environments everywhere.",
    icon: ShieldCheck,
  },
];

const FAQ_ITEMS = [
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Teacher Pro is designed to be flexible. You can cancel your subscription at any time from your account settings, with no long-term contracts or hidden fees.",
  },
  {
    question: "Do I keep my resources?",
    answer:
      "Absolutely. Every resource you generate and save stays in your personal library. Your teaching materials remain accessible even if you change plans.",
  },
  {
    question: "Can I upgrade later?",
    answer:
      "Of course. Start with Teacher Starter for free and upgrade to Teacher Pro whenever you're ready. Your account and saved resources carry over seamlessly.",
  },
  {
    question: "Will Teacher Pro receive future premium features?",
    answer:
      "Yes. Teacher Pro members receive access to new premium tools and AI capabilities as they launch—including upcoming ESL Adventure Box™ content and advanced generators.",
  },
];

const PAYMENT_METHODS = [
  { name: "Visa", className: "bg-[#1A1F71] text-white" },
  { name: "Mastercard", className: "bg-[#EB001B] text-white" },
  { name: "Amex", className: "bg-[#006FCF] text-white" },
  { name: "Apple Pay", className: "bg-foreground text-background" },
  { name: "Google Pay", className: "bg-background text-foreground border border-border" },
  { name: "PayPal", className: "bg-[#003087] text-white" },
  { name: "Stripe", className: "bg-[#635BFF] text-white" },
];

function ComparisonCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return (
      <span className="text-sm font-medium text-foreground">{value}</span>
    );
  }

  return value ? (
    <CheckCircle2 className="h-5 w-5 text-secondary mx-auto" aria-label="Included" />
  ) : (
    <X className="h-5 w-5 text-muted-foreground/50 mx-auto" aria-label="Not included" />
  );
}

function PremiumCtaButton({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      size="lg"
      onClick={onClick}
      className={cn(
        "h-14 px-8 text-base sm:text-lg font-semibold rounded-full bg-accent hover:bg-accent/90 text-accent-foreground border border-accent-border shadow-lg hover:shadow-xl transition-all group",
        className
      )}
    >
      <Sparkles className="h-5 w-5 group-hover:scale-110 transition-transform" />
      {children}
    </Button>
  );
}

export default function Upgrade() {
  const { toast } = useToast();
  const { profile, upgradePlan } = useSubscription();
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  const handleUpgradeClick = () => {
    setIsUpgradeOpen(true);
  };

  return (
    <div className="space-y-20 pb-8 animate-in fade-in duration-500">
      {/* Hero */}
      <section className="relative text-center pt-4 pb-2">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent rounded-3xl" />

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6">
          <Sparkles className="h-4 w-4" />
          <span>Premium for educators</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight text-primary mb-5">
          🌟 Unlock Teacher Pro
        </h1>

        <p className="text-xl md:text-2xl text-foreground font-medium max-w-2xl mx-auto leading-relaxed mb-4">
          Create unlimited professional teaching resources with the power of Lizzy AI™.
        </p>

        <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8">
          Save hours every week by generating classroom-ready teaching resources in seconds.
        </p>

        <div className="flex flex-col items-center gap-4">
          <PremiumCtaButton onClick={handleUpgradeClick}>
            Upgrade to Teacher Pro
          </PremiumCtaButton>
          <p className="text-sm text-muted-foreground">
            Cancel anytime • Secure payments • Instant activation
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">
            Choose Your Plan
          </h2>
          <p className="text-2xl md:text-3xl font-serif font-bold text-foreground">
            Simple, transparent pricing
          </p>
        </div>

        <PricingCards
          selectedPlan={profile.planId}
          currentPlan={profile.planId}
          onSelectPlan={(planId) => {
            upgradePlan(planId);
            toast({ title: "Plan selected", description: "Your subscription profile has been updated locally. Checkout will be connected soon." });
          }}
        />
      </section>

      {/* Feature Comparison */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
            Feature Comparison
          </h2>
          <p className="text-muted-foreground">
            See exactly what&apos;s included in each plan at a glance.
          </p>
        </div>

        <Card className="border-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="min-w-[180px] pl-6 font-semibold text-foreground">
                    Feature
                  </TableHead>
                  <TableHead className="text-center min-w-[140px] font-semibold text-foreground">
                    Teacher Starter
                  </TableHead>
                  <TableHead className="text-center min-w-[140px] font-semibold text-accent pr-6">
                    Teacher Pro
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {COMPARISON_ROWS.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="pl-6 font-medium">{row.feature}</TableCell>
                    <TableCell className="text-center">
                      <ComparisonCell value={row.starter} />
                    </TableCell>
                    <TableCell className="text-center pr-6">
                      <ComparisonCell value={row.pro} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </section>

      {/* Why Upgrade */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-secondary font-bold tracking-widest uppercase text-sm mb-3">
            Why Upgrade
          </h2>
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
            Built for the way you teach
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
          {WHY_UPGRADE.map((item) => (
            <Card
              key={item.title}
              className="border-border bg-background hover:border-primary/20 hover:shadow-md transition-all group"
            >
              <CardContent className="p-6">
                <div className="h-11 w-11 bg-primary/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-4">
                  <item.icon className="h-5 w-5" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Secure Payments */}
      <section className="space-y-6">
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-serif">Secure Payments</CardTitle>
            <CardDescription className="text-base max-w-lg mx-auto">
              We use industry-leading payment providers to keep your transactions safe and
              encrypted.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pb-8">
            <div className="flex flex-wrap justify-center gap-3">
              {PAYMENT_METHODS.map((method) => (
                <div
                  key={method.name}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-bold tracking-wide shadow-xs min-w-[88px] text-center",
                    method.className
                  )}
                >
                  {method.name}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground text-center max-w-md mx-auto leading-relaxed">
              Secure payment processing will be available before launch. You can explore plans
              today—checkout opens soon.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* FAQ */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="text-left font-semibold text-base sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Bottom CTA */}
      <UpgradeModal open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen} defaultPlan={profile.planId === "teacher_pro_yearly" ? "teacher_pro_yearly" : "teacher_pro_monthly"} onSelectPlan={(planId) => {
        upgradePlan(planId);
        toast({ title: "Plan selected", description: "Your subscription profile has been updated locally. Checkout will be connected soon." });
      }} />

      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />
        <div className="absolute right-0 top-0 opacity-10 translate-x-1/4 -translate-y-1/4">
          <Sparkles className="h-48 w-48" />
        </div>

        <div className="relative z-10 px-6 py-14 md:py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 max-w-xl mx-auto leading-tight">
            Ready to save hours every week?
          </h2>
          <PremiumCtaButton onClick={handleUpgradeClick}>
            Unlock Teacher Pro
          </PremiumCtaButton>
        </div>
      </section>
    </div>
  );
}
