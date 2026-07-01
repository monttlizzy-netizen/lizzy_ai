import { useGetDashboardStats, useGetRecentResources, useGetResourcesByType } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { FileText, Plus, BookOpen, Clock, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: recent, isLoading: recentLoading } = useGetRecentResources({ limit: 5 });
  const { data: byType, isLoading: byTypeLoading } = useGetResourcesByType();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back. Here's what's happening in your classroom.</p>
        </div>
        <Link href="/generate">
          <Button className="bg-secondary hover:bg-secondary/90 text-primary-foreground font-semibold h-11 px-6 shadow-sm">
            <Plus className="mr-2 h-5 w-5" />
            Generate Resource
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Resources</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-3xl font-bold text-foreground">{stats?.totalResources || 0}</div>
            )}
          </CardContent>
        </Card>
        
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Generated This Week</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-3xl font-bold text-foreground">{stats?.thisWeek || 0}</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Generated This Month</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <div className="text-3xl font-bold text-foreground">{stats?.thisMonth || 0}</div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-primary text-primary-foreground border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-primary-foreground/80">Most Used Type</CardTitle>
            <FileText className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-32 bg-primary-foreground/20" />
            ) : (
              <div className="text-2xl font-bold truncate text-primary-foreground">
                {stats?.mostUsedType?.replace('_', ' ') || "None"}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-3 text-foreground">
        <Card className="md:col-span-4 lg:col-span-2">
          <CardHeader>
            <CardTitle>Resource Distribution</CardTitle>
            <CardDescription>Types of resources you've generated.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {byTypeLoading ? (
              <div className="h-full flex items-center justify-center">
                <Skeleton className="h-full w-full" />
              </div>
            ) : byType && byType.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byType}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="resourceType" tickFormatter={(val) => val.replace('_', ' ')} tick={{fill: "hsl(var(--muted-foreground))"}} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{fill: "hsl(var(--muted-foreground))"}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: "hsl(var(--muted))"}}
                    contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "8px" }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-xl">
                No data available yet
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-3 lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Resources</CardTitle>
            <CardDescription>Your latest creations.</CardDescription>
          </CardHeader>
          <CardContent>
            {recentLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex flex-col gap-2">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                ))}
              </div>
            ) : recent && recent.length > 0 ? (
              <div className="space-y-6">
                {recent.map(resource => (
                  <Link key={resource.id} href={`/resources/${resource.id}`}>
                    <div className="flex flex-col group cursor-pointer hover:bg-muted p-2 -mx-2 rounded-md transition-colors">
                      <span className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                        {resource.title}
                      </span>
                      <div className="flex items-center text-xs text-muted-foreground mt-1 gap-2">
                        <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-sm font-medium">
                          {resource.resourceType.replace('_', ' ')}
                        </span>
                        <span>•</span>
                        <span>{format(new Date(resource.createdAt), "MMM d")}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                <FileText className="h-10 w-10 mx-auto mb-3 opacity-20" />
                <p>No resources generated yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}