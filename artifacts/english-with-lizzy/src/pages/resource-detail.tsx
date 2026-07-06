import { useRoute, Link, useLocation } from "wouter";
import { useGetResource, useDeleteResource, getListResourcesQueryKey, useToggleFavourite, useDuplicateResource } from "@workspace/api-client-react";
import { ResourceViewer } from "@/components/resource-viewer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Trash2, Printer, Download, Star, Copy, Edit2 } from "lucide-react";
import { format } from "date-fns";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function ResourceDetail() {
  const [, params] = useRoute("/resources/:id");
  const id = params?.id ? parseInt(params.id, 10) : null;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: resource, isLoading, isError } = useGetResource(id!, {
    query: { queryKey: ["resource", id], enabled: !!id }
  });

  const deleteMutation = useDeleteResource();
  const toggleFavMutation = useToggleFavourite();
  const duplicateMutation = useDuplicateResource();

  const handleDelete = () => {
    if (!id) return;
    
    deleteMutation.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Resource deleted" });
        queryClient.invalidateQueries({ queryKey: getListResourcesQueryKey() });
        setLocation("/resources");
      },
      onError: () => {
        toast({ title: "Failed to delete resource", variant: "destructive" });
      }
    });
  };

  const handleToggleFavourite = () => {
    if (!id) return;
    toggleFavMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListResourcesQueryKey() });
      }
    });
  };

  const handleDuplicate = () => {
    if (!id) return;
    duplicateMutation.mutate({ id }, {
      onSuccess: (newResource) => {
        toast({ title: "Resource duplicated successfully" });
        queryClient.invalidateQueries({ queryKey: getListResourcesQueryKey() });
        setLocation(`/resources/${newResource.id}`);
      },
      onError: () => {
        toast({ title: "Failed to duplicate resource", variant: "destructive" });
      }
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-md" />
          <Skeleton className="h-8 w-64" />
        </div>
        <Card className="p-8 space-y-8">
          <Skeleton className="h-12 w-3/4 mx-auto" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </Card>
      </div>
    );
  }

  if (isError || !resource) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Resource not found</h2>
        <p className="text-muted-foreground mb-8">The resource you're looking for doesn't exist or has been deleted.</p>
        <Link href="/resources">
          <Button>Back to My Resources</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 bg-background/95 backdrop-blur z-20 py-4 border-b border-border">
        <div className="flex items-center gap-4">
          <Link href="/resources">
            <Button variant="outline" size="icon" className="h-9 w-9 shrink-0">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary bg-secondary/10 px-2 py-0.5 rounded-sm">
                {resource.resourceType.replace('_', ' ')}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">
                {format(new Date(resource.createdAt), "MMMM d, yyyy")}
              </span>
            </div>
            <h1 className="text-xl font-serif font-bold text-foreground line-clamp-1">{resource.title}</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleToggleFavourite} 
            className="gap-2 bg-background hover:bg-muted"
          >
            <Star className={`h-4 w-4 ${resource.isFavourite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            <span className="hidden sm:inline">Favourite</span>
          </Button>
          <Button variant="outline" size="sm" onClick={handleDuplicate} className="gap-2 bg-background hover:bg-muted">
            <Copy className="h-4 w-4" />
            <span className="hidden sm:inline">Duplicate</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-background hover:bg-muted">
            <Edit2 className="h-4 w-4" />
            <span className="hidden sm:inline">Edit Title</span>
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()} className="gap-2 bg-background hover:bg-muted">
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">Print / PDF</span>
          </Button>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm" className="gap-2">
                <Trash2 className="h-4 w-4" />
                <span className="hidden sm:inline">Delete</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Resource?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete "{resource.title}". This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="bg-muted/30 p-4 rounded-lg flex flex-wrap gap-x-6 gap-y-2 text-sm border border-border mb-6">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">Curriculum:</span>
          <span className="text-muted-foreground">{resource.curriculum}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">Grade/Level:</span>
          <span className="text-muted-foreground">{resource.grade} {resource.englishLevel ? `/ ${resource.englishLevel}` : ''}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">Topic:</span>
          <span className="text-muted-foreground">{resource.topic}</span>
        </div>
        {resource.studentAge && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">Age:</span>
            <span className="text-muted-foreground">{resource.studentAge}</span>
          </div>
        )}
      </div>

      <div className="rounded-xl overflow-hidden border border-border shadow-xl bg-card">
        <ResourceViewer content={resource.content} />
      </div>
    </div>
  );
}