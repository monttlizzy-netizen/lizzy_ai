import { PublicPageShell } from "@/components/public-page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, MessageCircle, Clock3 } from "lucide-react";

const contactMethods = [
  { label: "Business email", value: "business@englishwithlizzy.com", icon: Mail },
  { label: "WhatsApp", value: "+27 000 000 0000", icon: MessageCircle },
  { label: "Office address", value: "Placeholder address, Cape Town, South Africa", icon: MapPin },
  { label: "Response time", value: "Typically within 1 business day", icon: Clock3 },
];

export default function ContactPage() {
  return (
    <PublicPageShell
      title="Contact the English With Lizzy team"
      description="Whether you are exploring licensing, support, or a custom rollout, the team is here to help with clear next steps."
    >
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          {contactMethods.map((item) => (
            <Card key={item.label} className="border-border/70 shadow-sm">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <div className="rounded-xl bg-primary/10 p-2 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base">{item.label}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-muted-foreground">{item.value}</CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="you@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea rows={6} placeholder="Tell us what you need help with." />
            </div>
            <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">Send message</Button>
          </CardContent>
        </Card>
      </div>
    </PublicPageShell>
  );
}
