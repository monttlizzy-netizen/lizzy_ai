import { useGetDashboardStats, useGetRecentResources, useGetResourcesByType } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { FileText, Plus, BookOpen, Clock, Activity, Star, ChevronRight, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useSubscription } from "@/hooks/use-subscription";
import { SubscriptionStatusCard } from "@/components/subscription/subscription-status-card";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: recent, isLoading: recentLoading } = useGetRecentResources({ limit: 5 });
  const { data: byType, isLoading: byTypeLoading } = useGetResourcesByType();
  const { profile, isStarter, remainingGenerations } = useSubscription();

  const StatCard = ({ title, value, icon: Icon, loading, subtitle }: { title: string, value: any, icon: any, loading: boolean, subtitle?: string }) => (
    <Card className="bg-card border-border hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            {loading ? (
              <Skeleton className="h-8 w-20 mt-1" />
            ) : (
              <div className="text-3xl font-bold text-foreground tracking-tight">{value}</div>
            )}
            {subtitle && !loading && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back. Here's what's happening in your classroom.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/resources">
            <Button variant="outline" className="bg-background">Browse Library</Button>
          </Link>
          <Link href="/generate">
            <Button className="bg-secondary hover:bg-secondary/90 text-primary-foreground font-semibold shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              New Resource
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-border bg-gradient-to-br from-primary/10 via-background to-accent/10 shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Subscription overview</p>
                <h2 className="mt-2 text-2xl font-serif font-bold text-foreground">{isStarter ? "Teacher Starter" : "Teacher Pro"}</h2>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  {isStarter
                    ? "You have a limited free allowance. Upgrade to remove the cap and unlock every generator."
                    : "You have unlimited generations and full feature access."}
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/70 p-4 text-center">
                <p className="text-sm text-muted-foreground">Remaining free generations</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{Number.isFinite(remainingGenerations) ? remainingGenerations : "∞"}</p>
                <Link href="/upgrade">
                  <Button className="mt-4 w-full">
                    <Crown className="mr-2 h-4 w-4" />
                    Upgrade Plan
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
        <SubscriptionStatusCard profile={profile} onUpgrade={() => window.location.assign("/upgrade")} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Resources" 
          value={stats?.totalResources || 0} 
          icon={BookOpen} 
          loading={statsLoading} 
        />
        <StatCard 
          title="Generated This Week" 
          value={stats?.thisWeek || 0} 
          icon={Activity} 
          loading={statsLoading} 
        />
        <StatCard 
          title="Favourites" 
          value={stats?.favouritesCount || 0} 
          icon={Star} 
          loading={statsLoading} 
          subtitle="Saved for quick access"
        />
        <Card className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground border-none shadow-md overflow-hidden relative">
          <div className="absolute right-0 top-0 opacity-10 translate-x-1/4 -translate-y-1/4">
            <FileText className="h-32 w-32" />
          </div>
          <CardContent className="p-6 relative z-10">
            <div className="flex flex-col h-full justify-between gap-4">
              <p className="text-sm font-medium text-primary-foreground/80">Most Used Type</p>
              {statsLoading ? (
                <Skeleton className="h-8 w-32 bg-primary-foreground/20" />
              ) : (
                <div className="text-2xl font-bold truncate">
                  {stats?.mostUsedType?.replace('_', ' ') || "None yet"}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-3">
        <Card className="md:col-span-4 lg:col-span-2 border-border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle>Resource Distribution</CardTitle>
            <CardDescription>Types of resources you've generated.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
            {byTypeLoading ? (
              <div className="h-full flex items-center justify-center">
                <Skeleton className="h-full w-full rounded-xl" />
              </div>
            ) : byType && byType.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byType} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="resourceType" 
                    tickFormatter={(val) => val.replace('_', ' ')} 
                    tick={{fill: "hsl(var(--muted-foreground))", fontSize: 12}} 
                    axisLine={false} 
                    tickLine={false}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    allowDecimals={false} 
                    tick={{fill: "hsl(var(--muted-foreground))", fontSize: 12}} 
                    axisLine={false} 
                    tickLine={false} 
                  />
                  <Tooltip 
                    cursor={{fill: "hsl(var(--muted))"}}
                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }}
                    labelFormatter={(label) => label.replace('_', ' ')}
                  />
                  <Bar dataKey="count" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-xl bg-muted/20">
                <BarChart className="h-10 w-10 opacity-20 mb-2" />
                <p>No data available yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-3 lg:col-span-1 border-border shadow-sm flex flex-col">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest creations.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto px-0">
            {recentLoading ? (
              <div className="space-y-4 px-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="flex flex-col gap-2 py-2">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                ))}
              </div>
            ) : recent && recent.length > 0 ? (
              <div className="divide-y divide-border">
                {recent.map(resource => (
                  <Link key={resource.id} href={`/resources/${resource.id}`}>
                    <div className="flex flex-col group cursor-pointer hover:bg-muted/50 px-6 py-4 transition-colors">
                      <span className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1">
                        {resource.title}
                      </span>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center text-xs text-muted-foreground gap-2">
                          <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-sm font-medium truncate max-w-[120px]">
                            {resource.resourceType.replace('_', ' ')}
                          </span>
                          <span>•</span>
                          <span>{format(new Date(resource.createdAt), "MMM d")}</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground px-6">
                <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 opacity-50" />
                </div>
                <p className="text-sm mb-4">No resources generated yet.</p>
                <Link href="/generate">
                  <Button variant="outline" size="sm" className="bg-background">Create One</Button>
                </Link>
              </div>
            )}
          </CardContent>
          {recent && recent.length > 0 && (
            <div className="p-4 border-t border-border mt-auto bg-muted/10 text-center">
              <Link href="/resources" className="text-sm font-medium text-primary hover:underline">
                View all resources
              </Link>
            </div>
          )}
        </Card>
      </div>
      
      <div className="pt-6">
        <h2 className="text-xl font-serif font-bold text-foreground mb-4">Quick Generators</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { title: "Worksheet", icon: FileText, type: "Worksheet" },
            { title: "Lesson Plan", icon: BookOpen, type: "Lesson_Plan" },
            { title: "Quiz", icon: Activity, type: "Quiz" },
            { title: "Reading", icon: BookOpen, type: "Reading_Passage" },
            { title: "Vocabulary", icon: FileText, type: "Vocabulary_List" },
            { title: "More", icon: Plus, type: "all" }
          ].map((item, i) => (
            <Link key={i} href={item.type === 'all' ? '/generate' : `/generate?type=${item.type}`}>
              <Card className="bg-card hover:bg-muted/50 border-border hover:border-primary/30 transition-all cursor-pointer group text-center py-4 px-2 shadow-sm h-full flex flex-col items-center justify-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">{item.title}</span>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
