import { useState } from "react";
import { useListResources, useDeleteResource, getListResourcesQueryKey, useToggleFavourite } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Plus, Trash2, Calendar, GraduationCap, BookOpen, Star, MoreVertical, Edit2, Copy, FolderInput } from "lucide-react";
import { format } from "date-fns";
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

export default function Favourites() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const { data: resources, isLoading } = useListResources({ favouritesOnly: true });
  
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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground flex items-center gap-3">
            <Star className="h-8 w-8 text-yellow-400 fill-yellow-400" />
            Favourites
          </h1>
          <p className="text-muted-foreground mt-2">Your most loved and frequently used teaching materials.</p>
        </div>
        <Link href="/generate">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            New Resource
          </Button>
        </Link>
      </div>

      <div className="w-full">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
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
        ) : resources && resources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {resources.map((resource) => (
              <Card key={resource.id} className="flex flex-col overflow-hidden hover:shadow-md transition-shadow bg-card group border-border relative">
                <div className="h-2 bg-gradient-to-r from-yellow-400 to-yellow-500 w-full" />
                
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
          <Card className="flex flex-col items-center justify-center py-16 text-center border-dashed border-2 bg-card/50 max-w-2xl mx-auto mt-12">
            <div className="h-16 w-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mb-4">
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No favourites yet</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              You haven't added any resources to your favourites. Click the star icon on any resource card to add it here for quick access.
            </p>
            <Link href="/resources">
              <Button variant="outline" className="bg-background">
                Browse My Resources
              </Button>
            </Link>
          </Card>
        )}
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
