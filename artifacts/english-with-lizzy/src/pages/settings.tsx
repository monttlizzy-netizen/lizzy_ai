import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, User, Mail, Shield, Bell } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GenerateInputCurriculum } from "@workspace/api-client-react";

export default function Settings() {
  const { user } = useAuth();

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
                <Settings className="h-5 w-5" />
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
          <Card className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground border-none shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <CardHeader className="pb-4 relative z-10">
              <CardTitle className="text-2xl font-serif">Lizzy Pro</CardTitle>
              <CardDescription className="text-primary-foreground/80 text-base">You are currently on the Free plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 relative z-10">
              <div className="bg-primary-foreground/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Resources Generated</span>
                  <span className="text-sm font-bold">4 / 10</span>
                </div>
                <div className="h-2 w-full bg-primary-foreground/20 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-[40%] rounded-full"></div>
                </div>
                <p className="text-xs text-primary-foreground/70 mt-2 text-right">Resets in 12 days</p>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                  <span className="text-sm">Unlimited resource generation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                  <span className="text-sm">Priority AI processing speed</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                  <span className="text-sm">Custom branding & logos</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                  <span className="text-sm">Export to MS Word (.docx)</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter className="relative z-10 pt-4 pb-6">
              <Button variant="secondary" className="w-full font-semibold h-12 text-base shadow-lg hover:shadow-xl transition-all">
                Upgrade to Pro
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
