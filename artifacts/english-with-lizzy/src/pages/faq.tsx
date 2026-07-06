import { PublicPageShell } from "@/components/public-page-shell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I get started?",
    answer: "Create an account, choose a generator, and begin with a topic or curriculum goal. Most educators are producing classroom-ready resources within minutes.",
  },
  {
    question: "Is the platform suitable for homeschooling?",
    answer: "Yes. The same tools work well for tutors, homeschooling families, and classroom teachers because they are flexible and curriculum-aware.",
  },
  {
    question: "Will I be able to export and print resources?",
    answer: "Yes. Resources are designed for immediate export, download, or print so they are ready for lesson delivery.",
  },
  {
    question: "Is billing ready for Stripe or Paddle later?",
    answer: "The current product uses a local placeholder payment layer, which is intentionally modular so Paddle or another provider can be connected later without redesigning the app.",
  },
];

export default function FaqPage() {
  return (
    <PublicPageShell
      title="Frequently asked questions"
      description="A concise overview of how the platform works, what is included, and how it is being prepared for launch."
    >
      <div className="mx-auto max-w-3xl rounded-3xl border border-border/70 bg-card p-6 shadow-sm">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base font-semibold">{item.question}</AccordionTrigger>
              <AccordionContent className="text-base leading-7 text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </PublicPageShell>
  );
}
