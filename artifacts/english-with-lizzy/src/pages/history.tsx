import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Search, Plus, Trash2, FileText, Calendar, GraduationCap, BookOpen, Star, Download, Eye, ArrowUpDown } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { deleteHistoryResource, HistoryResource, readHistoryResources, updateHistoryResource } from "@/lib/history";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "alphabetical", label: "Alphabetical" },
] as const;

export default function History() {
  const { toast } = useToast();
  const [resources, setResources] = useState<HistoryResource[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [resourceType, setResourceType] = useState("all");
  const [sortBy, setSortBy] = useState<(typeof SORT_OPTIONS)[number]["value"]>("newest");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setResources(readHistoryResources());
  }, []);

  const filteredResources = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();
    const filtered = resources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(normalizedSearch) ||
        resource.topic.toLowerCase().includes(normalizedSearch) ||
        resource.grade.toLowerCase().includes(normalizedSearch) ||
        resource.language.toLowerCase().includes(normalizedSearch);

      const matchesType = resourceType === "all" || resource.resourceType === resourceType;
      return matchesSearch && matchesType;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [resources, resourceType, searchTerm, sortBy]);

  const handleDelete = () => {
    if (!deleteId) {
      return;
    }

    const nextResources = deleteHistoryResource(deleteId);
    setResources(nextResources);
    setDeleteId(null);
    toast({ title: "History item deleted", description: "The resource has been removed from your history." });
  };

  const handleToggleFavourite = (id: string) => {
    const nextResources = updateHistoryResource(id, { isFavourite: !resources.find((resource) => resource.id === id)?.isFavourite });
    setResources(nextResources);
  };

  const handleDownload = (resource: HistoryResource) => {
    const blob = new Blob([JSON.stringify(resource.content ?? resource, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${resource.title.replace(/\s+/g, "-").toLowerCase()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast({ title: "Downloaded", description: `${resource.title} has been downloaded.` });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">History</h1>
          <p className="text-muted-foreground mt-2">Review and revisit every resource you have generated.</p>
        </div>
        <Link href="/generate">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            Generate Resource
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Filters</CardTitle>
            <CardDescription>Search, sort, and narrow your history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search history" className="pl-9 bg-background" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Resource Type</label>
              <Select value={resourceType} onValueChange={setResourceType}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Worksheet">Worksheet</SelectItem>
                  <SelectItem value="Lesson_Plan">Lesson Plan</SelectItem>
                  <SelectItem value="Quiz">Quiz</SelectItem>
                  <SelectItem value="Reading_Passage">Reading Passage</SelectItem>
                  <SelectItem value="Vocabulary_List">Vocabulary List</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Sort</label>
              <Select value={sortBy} onValueChange={(value) => setSortBy(value as (typeof SORT_OPTIONS)[number]["value"])}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {filteredResources.length > 0 ? (
            filteredResources.map((resource) => (
              <Card key={resource.id} className="border-border bg-card shadow-sm">
                <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-secondary">
                          {resource.resourceType.replace("_", " ")}
                        </span>
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                          {resource.language}
                        </span>
                      </div>
                      <CardTitle className="text-xl leading-tight">{resource.title}</CardTitle>
                      <CardDescription className="text-sm text-muted-foreground">
                        Created {format(new Date(resource.createdAt), "MMM d, yyyy • HH:mm")}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleToggleFavourite(resource.id)} className="h-9 w-9">
                        <Star className={`h-4 w-4 ${resource.isFavourite ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                      </Button>
                      <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => handleDownload(resource)}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => setDeleteId(resource.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                      <span>Subject: {resource.topic}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
                      <span>Grade: {resource.grade}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 shrink-0 text-primary" />
                      <span>Date: {format(new Date(resource.createdAt), "MMM d, yyyy")}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-border bg-muted/20 px-6 py-4">
                  <div className="flex flex-wrap gap-3">
                    <Link href="/generate">
                      <Button variant="outline" className="bg-background">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                    </Link>
                    <Button variant="outline" className="bg-background" onClick={() => handleDownload(resource)}>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))
          ) : (
            <Card className="flex flex-col items-center justify-center border-dashed border-2 bg-card/50 py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">No history items yet</h3>
              <p className="mb-6 max-w-md text-sm text-muted-foreground">
                Your generated resources will appear here automatically. Start creating something new and it will be saved for later.
              </p>
              <Link href="/generate">
                <Button className="bg-secondary hover:bg-secondary/90 text-primary-foreground">
                  Generate your first resource
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this item?</AlertDialogTitle>
            <AlertDialogDescription>
              This will delete the history entry immediately from your local history list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
