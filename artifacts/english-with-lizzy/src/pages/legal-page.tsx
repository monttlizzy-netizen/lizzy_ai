import { PublicPageShell } from "@/components/public-page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pages = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    content: "We respect the privacy of educators and learners. This placeholder policy will be finalized before public launch and will describe data handling, retention, and opt-out rights.",
  },
  {
    slug: "terms",
    title: "Terms of Service",
    content: "These terms govern access to the platform, acceptable use, subscription conditions, and intellectual property expectations for student-facing materials.",
  },
  {
    slug: "refunds",
    title: "Refund Policy",
    content: "Refunds are handled in line with applicable consumer law and the payment provider configuration. Placeholder policy language is in place for final legal review.",
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    content: "The application uses functional and preference cookies to improve reliability and the user experience. Additional cookie controls will be added before launch.",
  },
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    content: "Accessibility is a priority in the product experience. Keyboard navigation, semantic structure, and contrast are all being maintained as the interface continues to evolve.",
  },
  {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    content: "The platform is intended for educational and lawful use. The service must not be used to produce harmful, deceptive, or abusive content.",
  },
  {
    slug: "ai-disclaimer",
    title: "AI Disclaimer",
    content: "AI-generated outputs are assistive tools that should be reviewed by educators before distribution. Final responsibility for classroom use remains with the teacher or institution.",
  },
  {
    slug: "status",
    title: "Status Page",
    content: "The service is currently operational for preview and testing. Planned maintenance or incident updates will be published here before launch.",
  },
];

export default function LegalPage({ title, content }: { title: string; content: string }) {
  return (
    <PublicPageShell
      title={title}
      description="Placeholder legal and policy content prepared for launch readiness and future review."
    >
      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-base leading-8 text-muted-foreground">
          <p>{content}</p>
          <p>
            Business details, company registration, and supporting documentation should be inserted here before the public launch.
          </p>
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

export function getLegalPageBySlug(slug: string) {
  return pages.find((page) => page.slug === slug) ?? pages[0];
}
