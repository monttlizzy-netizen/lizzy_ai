import { PublicPageShell } from "@/components/public-page-shell";
import { BadgeCheck, Sparkles, ShieldCheck, Users } from "lucide-react";

const pillars = [
  {
    title: "Pedagogy-first design",
    description: "Every generator is designed around real classroom workflows and curriculum outcomes.",
    icon: BadgeCheck,
  },
  {
    title: "Secure and private",
    description: "Teacher content stays protected and never gets repurposed without consent.",
    icon: ShieldCheck,
  },
  {
    title: "Built for modern teaching",
    description: "From homeschool planning to international classrooms, the platform adapts to different contexts.",
    icon: Users,
  },
  {
    title: "Premium experience",
    description: "Polished layouts, fast delivery, and professional export options make every resource presentation-ready.",
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <PublicPageShell
      title="A premium AI workspace for educators"
      description="English With Lizzy was created to make teacher planning faster, more sustainable, and more inspiring without compromising quality."
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-foreground">Why the platform exists</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Teachers should never have to spend their best energy formatting worksheets, writing parent letters, or redesigning assessments from scratch. Lizzy helps you move from idea to classroom-ready resource in minutes.
          </p>
        </div>
        <div className="rounded-3xl border border-border/70 bg-primary/5 p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-foreground">Mission statement</h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            To provide educators with an elegant, dependable AI workspace that saves time and elevates the quality of teaching materials.
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="rounded-2xl border border-border/70 bg-background p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <pillar.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">{pillar.title}</h3>
            <p className="mt-3 text-base leading-7 text-muted-foreground">{pillar.description}</p>
          </div>
        ))}
      </div>
    </PublicPageShell>
  );
}
