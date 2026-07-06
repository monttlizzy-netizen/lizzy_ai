import { Link, useLocation } from "wouter";
import { GraduationCap, LayoutDashboard, Sparkles, BookOpen, Clock, Settings, ArrowUpCircle, Store, Award, Gift, LogOut, Menu } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Generate Resource", href: "/generate", icon: Sparkles },
  { name: "My Resources", href: "/resources", icon: BookOpen },
  { name: "History", href: "/history", icon: Clock },
];

const secondaryNavItems = [
  { name: "Marketplace", href: "/marketplace", icon: Store, badge: "Coming Soon" },
  { name: "Certificates", href: "/certificates", icon: Award, badge: "Coming Soon" },
  { name: "Adventure Box™", href: "/adventure-box", icon: Gift, badge: "Coming Soon" },
];

const bottomNavItems = [
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Unlock Teacher Pro", href: "/upgrade", icon: ArrowUpCircle, highlight: true },
];

export function AppSidebar({ className }: { className?: string }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const NavLinks = () => (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <Link href="/dashboard" className="flex items-center gap-2 text-xl font-serif font-bold text-sidebar-foreground">
          <GraduationCap className="h-7 w-7 text-primary" />
          <span>Lizzy AI<span className="text-accent">™</span></span>
        </Link>
      </div>

      <div className="flex-1 px-4 space-y-8 overflow-y-auto">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/dashboard" && location.startsWith(item.href));
            return (
              <Link key={item.name} href={item.href}>
                <div className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}>
                  <item.icon className={cn("h-5 w-5", isActive ? "text-primary-foreground" : "text-sidebar-foreground/50")} />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          <div className="px-3 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-2">Explore</div>
          {secondaryNavItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer group",
                location === item.href
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}>
                <div className="flex items-center gap-3 opacity-70 group-hover:opacity-100">
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </div>
                {item.badge && (
                  <span className="text-[10px] uppercase font-bold bg-muted text-muted-foreground px-1.5 py-0.5 rounded-sm">
                    Soon
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-1">
        {bottomNavItems.map((item) => (
          <Link key={item.name} href={item.href}>
            <div className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer",
              item.highlight 
                ? "bg-accent/10 text-accent hover:bg-accent/20" 
                : location === item.href
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}>
              <item.icon className="h-5 w-5" />
              {item.name}
            </div>
          </Link>
        ))}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 bg-primary">
              <AvatarFallback className="text-xs bg-primary text-primary-foreground">{user?.name?.charAt(0) || "T"}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold truncate max-w-[120px]">{user?.name || "Teacher"}</span>
              <span className="text-xs text-sidebar-foreground/60 truncate max-w-[120px]">{user?.email || "teacher@school.com"}</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={logout} className="text-sidebar-foreground/60 hover:text-destructive hover:bg-destructive/10">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className={cn("hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border shrink-0 z-20", className)}>
        <NavLinks />
      </aside>
      
      {/* Mobile Nav Trigger */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="bg-background shadow-sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 bg-sidebar border-r-0">
            <NavLinks />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}