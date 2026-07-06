import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, User, Mail, Shield, Bell, SettingsIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GenerateInputCurriculum } from "@workspace/api-client-react";
import { useSubscription } from "@/hooks/use-subscription";
import { SubscriptionStatusCard } from "@/components/subscription/subscription-status-card";

export default function Settings() {
  const { user } = useAuth();
  const { profile, isStarter } = useSubscription();

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account settings and preferences.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_350px]">
        <div className="space-y-8">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 text-primary mb-1">
                <User className="h-5 w-5" />
                <CardTitle className="text-xl">Profile Information</CardTitle>
              </div>
              <CardDescription>Update your account details and public profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={user?.name || ""} className="max-w-md bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="flex items-center gap-2 max-w-md">
                  <Input id="email" type="email" defaultValue={user?.email || ""} disabled className="bg-muted text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Mail className="h-3 w-3" /> Contact support to change your email address.
                </p>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t border-border py-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Profile Changes</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 text-primary mb-1">
                <SettingsIcon className="h-5 w-5" />
                <CardTitle className="text-xl">Preferences</CardTitle>
              </div>
              <CardDescription>Customize your Lizzy AI experience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-base font-semibold">Appearance</Label>
                  <p className="text-sm text-muted-foreground">Switch between light and dark themes.</p>
                </div>
                <div className="bg-muted p-1 rounded-lg">
                  <ThemeToggle />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label className="text-base font-semibold">Default Curriculum</Label>
                  <p className="text-sm text-muted-foreground">This curriculum will be pre-selected when generating new resources.</p>
                </div>
                <Select defaultValue={GenerateInputCurriculum.General_English}>
                  <SelectTrigger className="w-full max-w-md bg-background">
                    <SelectValue placeholder="Select curriculum" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(GenerateInputCurriculum).map((v) => (
                      <SelectItem key={v} value={v}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Bell className="h-4 w-4" /> Notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">Manage what we email you about.</p>
                </div>
                
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="notify-updates">Product Updates</Label>
                      <p className="text-xs text-muted-foreground">New features and tools added to Lizzy AI.</p>
                    </div>
                    <Switch id="notify-updates" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="notify-tips">Teaching Tips</Label>
                      <p className="text-xs text-muted-foreground">Weekly newsletters with prompt ideas and workflows.</p>
                    </div>
                    <Switch id="notify-tips" defaultChecked />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t border-border py-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Preferences</Button>
            </CardFooter>
          </Card>
          
          <Card className="border-destructive/20 shadow-none">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 text-destructive mb-1">
                <Shield className="h-5 w-5" />
                <CardTitle className="text-xl">Danger Zone</CardTitle>
              </div>
              <CardDescription>Irreversible actions regarding your account.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 border border-destructive/20 bg-destructive/5 rounded-lg">
                <div>
                  <h4 className="font-semibold text-foreground">Delete Account</h4>
                  <p className="text-sm text-muted-foreground">Permanently delete your account and all generated resources.</p>
                </div>
                <Button variant="destructive" className="shrink-0">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <SubscriptionStatusCard profile={profile} onUpgrade={() => window.location.assign("/upgrade")} />
          <Card className="border-border bg-background shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Subscription details</CardTitle>
              <CardDescription>Current plan, billing status, and renewal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-4 py-3">
                <span className="text-sm text-muted-foreground">Current plan</span>
                <span className="font-semibold text-foreground">{isStarter ? "Teacher Starter" : "Teacher Pro"}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-4 py-3">
                <span className="text-sm text-muted-foreground">Billing status</span>
                <span className="font-semibold text-foreground">{profile.status === "canceled" ? "Canceled" : "Active"}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-4 py-3">
                <span className="text-sm text-muted-foreground">Renewal placeholder</span>
                <span className="font-semibold text-foreground">Payment provider coming soon</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => window.location.assign("/upgrade")}>Upgrade Plan</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
