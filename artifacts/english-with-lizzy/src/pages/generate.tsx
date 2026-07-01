import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGenerateResource, useCreateResource, GenerateInputResourceType, GenerateInputCurriculum } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResourceViewer } from "@/components/resource-viewer";
import { Sparkles, Loader2, Download, Save, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const formSchema = z.object({
  curriculum: z.nativeEnum(GenerateInputCurriculum),
  resourceType: z.nativeEnum(GenerateInputResourceType),
  grade: z.string().min(1, "Grade is required"),
  studentAge: z.string().optional(),
  englishLevel: z.string().optional(),
  topic: z.string().min(3, "Topic must be at least 3 characters"),
  lessonDuration: z.string().optional(),
  specialInstructions: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function Generate() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const generateMutation = useGenerateResource();
  const createMutation = useCreateResource();
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [savedResource, setSavedResource] = useState<any>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      curriculum: GenerateInputCurriculum.General_English,
      resourceType: GenerateInputResourceType.Worksheet,
      grade: "",
      studentAge: "",
      englishLevel: "",
      topic: "",
      lessonDuration: "",
      specialInstructions: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    generateMutation.mutate({ data }, {
      onSuccess: (result) => {
        setGeneratedContent(result);
        setSavedResource(null);
        toast({
          title: "Resource generated successfully!",
          description: "Review and save your content below.",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to generate resource",
          description: error?.error || "An unexpected error occurred.",
          variant: "destructive",
        });
      }
    });
  };

  const handleSave = () => {
    if (!generatedContent) return;

    const data = form.getValues();
    const payload = {
      ...data,
      title: generatedContent.title,
      content: generatedContent,
    };

    createMutation.mutate({ data: payload }, {
      onSuccess: (resource) => {
        setSavedResource(resource);
        toast({
          title: "Resource saved!",
          description: "You can find it in 'My Resources'.",
        });
        setLocation(`/resources/${resource.id}`);
      },
      onError: () => {
        toast({
          title: "Failed to save resource",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Generate Resource</h1>
        <p className="text-muted-foreground mt-2">Create targeted, professional materials tailored to your classroom.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[400px_1fr] xl:grid-cols-[450px_1fr]">
        {/* Form Column */}
        <Card className="h-fit sticky top-6 border border-border shadow-sm">
          <CardHeader className="bg-muted/50 border-b border-border rounded-t-xl pb-6">
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI Parameters
            </CardTitle>
            <CardDescription>Tell Lizzy what you need.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="curriculum"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Curriculum</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select curriculum" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.values(GenerateInputCurriculum).map((v) => (
                              <SelectItem key={v} value={v}>{v}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="resourceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(GenerateInputResourceType).map(([k, v]) => (
                              <SelectItem key={v} value={v}>{v}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic / Subject Matter</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Past Continuous vs Past Simple" {...field} className="bg-background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="grade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Grade</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Grade 8" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="englishLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Level (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. B1 Intermediate" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="studentAge"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. 13-14" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lessonDuration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Duration (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. 45 mins" {...field} className="bg-background" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="specialInstructions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Special Instructions (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Any specific vocabulary to include, activities to avoid, cultural contexts to consider..." 
                          className="min-h-[100px] resize-y bg-background" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-semibold group bg-primary hover:bg-primary/90 text-primary-foreground mt-4"
                  disabled={generateMutation.isPending}
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Lizzy is writing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5 group-hover:text-accent transition-colors" />
                      Generate Content
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Output Column */}
        <div className="flex flex-col gap-6">
          {!generatedContent && !generateMutation.isPending && (
            <Card className="h-full min-h-[500px] flex items-center justify-center bg-card/50 border-dashed border-2 border-border shadow-none">
              <div className="text-center p-8 max-w-sm">
                <div className="inline-flex items-center justify-center p-4 bg-muted rounded-full mb-4">
                  <Sparkles className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">Ready to generate</h3>
                <p className="text-sm text-muted-foreground">
                  Fill out the parameters on the left and click Generate. Lizzy will craft a comprehensive resource in seconds.
                </p>
              </div>
            </Card>
          )}

          {generateMutation.isPending && (
            <Card className="h-full min-h-[500px] flex flex-col items-center justify-center bg-card border-border shadow-sm p-8">
              <Loader2 className="h-12 w-12 text-accent animate-spin mb-6" />
              <h3 className="text-xl font-serif font-medium text-foreground mb-2">Crafting your resource</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Analyzing curriculum standards, structuring activities, and writing tailored content for {form.getValues().grade}...
              </p>
              <div className="w-full max-w-xs bg-muted rounded-full h-2 mt-8 overflow-hidden">
                <div className="bg-secondary h-full rounded-full animate-[pulse_2s_ease-in-out_infinite] w-[60%]"></div>
              </div>
            </Card>
          )}

          {generatedContent && !generateMutation.isPending && (
            <>
              <div className="flex items-center justify-between bg-card p-4 rounded-xl border border-border shadow-sm sticky top-6 z-10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Generation Complete</p>
                    <p className="text-xs text-muted-foreground">Review your content before saving.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="hidden sm:flex" onClick={() => window.print()}>
                    <Download className="mr-2 h-4 w-4" />
                    Print PDF
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={handleSave} 
                    disabled={createMutation.isPending || !!savedResource}
                    className="bg-secondary hover:bg-secondary/90 text-primary-foreground"
                  >
                    {createMutation.isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : savedResource ? (
                      <Check className="mr-2 h-4 w-4" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    {savedResource ? "Saved!" : "Save Resource"}
                  </Button>
                </div>
              </div>

              <Card className="overflow-hidden border-border shadow-md">
                <ResourceViewer content={generatedContent} />
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}