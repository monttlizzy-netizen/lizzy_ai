import { useState } from "react";
import { useListResources, useDeleteResource, getListResourcesQueryKey, useToggleFavourite } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { Search, Plus, Trash2, FileText, Calendar, GraduationCap, BookOpen, Star, MoreVertical, Edit2, Copy, FolderInput } from "lucide-react";
import { format } from "date-fns";
import { GenerateInputResourceType } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState("");
  const [resourceType, setResourceType] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [filterFavs, setFilterFavs] = useState(false);
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const { data: resources, isLoading } = useListResources(
    { 
      resourceType: resourceType !== "all" ? resourceType : undefined,
      favouritesOnly: filterFavs ? true : undefined,
    }
  );
  
  const deleteMutation = useDeleteResource();
  const toggleFavMutation = useToggleFavourite();

  const handleDelete = () => {
    if (!deleteId) return;
    
    deleteMutation.mutate({ id: deleteId }, {
      onSuccess: () => {
        toast({ title: "Resource deleted" });
        queryClient.invalidateQueries({ queryKey: getListResourcesQueryKey() });
        setDeleteId(null);
      },
      onError: () => {
        toast({ title: "Failed to delete resource", variant: "destructive" });
        setDeleteId(null);
      }
    });
  };

  const handleToggleFav = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListResourcesQueryKey() });
      }
    });
  };

  const filteredResources = resources?.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Resource Library</h1>
          <p className="text-muted-foreground mt-2">Manage and view your generated teaching materials.</p>
        </div>
        <Link href="/generate">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            New Resource
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Filters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search titles, topics..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 bg-background"
                  />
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
                    {Object.entries(GenerateInputResourceType).map(([k, v]) => (
                      <SelectItem key={v} value={v}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-2">
                <Button 
                  variant={filterFavs ? "secondary" : "outline"} 
                  className="w-full justify-start"
                  onClick={() => setFilterFavs(!filterFavs)}
                >
                  <Star className={`mr-2 h-4 w-4 ${filterFavs ? 'fill-current text-secondary-foreground' : ''}`} />
                  {filterFavs ? "Showing Favourites" : "Show Favourites Only"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="flex flex-col">
                  <CardHeader className="pb-4">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-4/5" />
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Skeleton className="h-9 w-full" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : filteredResources && filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="flex flex-col overflow-hidden hover:shadow-md transition-shadow bg-card group border-border relative">
                  <div className="h-2 bg-gradient-to-r from-primary to-secondary w-full" />
                  
                  <div className="absolute top-4 right-4 flex gap-1 z-10">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground bg-background/80 hover:bg-background shadow-sm"
                      onClick={(e) => handleToggleFav(e, resource.id)}
                    >
                      <Star className={`h-4 w-4 ${resource.isFavourite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground bg-background/80 hover:bg-background shadow-sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <Link href={`/resources/${resource.id}`}>
                          <DropdownMenuItem className="cursor-pointer">
                            <BookOpen className="mr-2 h-4 w-4" /> View
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem className="cursor-pointer">
                          <Edit2 className="mr-2 h-4 w-4" /> Edit Title
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                          <Copy className="mr-2 h-4 w-4" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                          <FolderInput className="mr-2 h-4 w-4" /> Move to Folder
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                          onClick={() => setDeleteId(resource.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <CardHeader className="pb-4 pt-6">
                    <div className="flex justify-between items-start mb-2 pr-16">
                      <span className="inline-flex items-center rounded-full bg-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-secondary">
                        {resource.resourceType.replace('_', ' ')}
                      </span>
                    </div>
                    <CardTitle className="text-xl leading-tight line-clamp-2 pr-2" title={resource.title}>
                      <Link href={`/resources/${resource.id}`} className="hover:text-primary transition-colors cursor-pointer">
                        {resource.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4 text-sm">
                    <div className="grid grid-cols-1 gap-y-3 text-muted-foreground">
                      <div className="flex items-center gap-2" title="Curriculum">
                        <BookOpen className="h-4 w-4 shrink-0" />
                        <span className="truncate">{resource.curriculum}</span>
                      </div>
                      <div className="flex items-center gap-2" title="Grade & Topic">
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        <span className="truncate">{resource.grade} • {resource.topic}</span>
                      </div>
                      <div className="flex items-center gap-2" title="Date">
                        <Calendar className="h-4 w-4 shrink-0" />
                        <span className="truncate">{format(new Date(resource.createdAt), "MMM d, yyyy")}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 bg-muted/20 border-t border-border mt-auto px-6 py-4">
                    <Link href={`/resources/${resource.id}`} className="w-full">
                      <Button variant="outline" className="w-full bg-background hover:bg-muted group-hover:border-primary/50 transition-all">
                        View Resource
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="flex flex-col items-center justify-center py-16 text-center border-dashed border-2 bg-card/50">
              <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No resources found</h3>
              <p className="text-muted-foreground max-w-sm mb-6">
                {searchTerm || resourceType !== "all" || filterFavs
                  ? "We couldn't find any resources matching your filters. Try adjusting them."
                  : "You haven't generated any resources yet. Head over to the generator to get started."}
              </p>
              {searchTerm || resourceType !== "all" || filterFavs ? (
                <Button variant="outline" onClick={() => { setSearchTerm(""); setResourceType("all"); setFilterFavs(false); }}>
                  Clear Filters
                </Button>
              ) : (
                <Link href="/generate">
                  <Button className="bg-secondary hover:bg-secondary/90 text-primary-foreground">
                    Generate Your First Resource
                  </Button>
                </Link>
              )}
            </Card>
          )}
        </div>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your generated resource
              from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete Resource
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
