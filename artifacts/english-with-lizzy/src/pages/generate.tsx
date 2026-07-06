import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGenerateResource, useCreateResource, GenerateInputResourceType, GenerateInputCurriculum } from "@workspace/api-client-react";
import { useSubscription } from "@/hooks/use-subscription";
import { UpgradeModal } from "@/components/subscription/upgrade-modal";
import { SubscriptionService } from "@/lib/subscription";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResourceViewer } from "@/components/resource-viewer";
import { Sparkles, Loader2, Download, Save, Check, FileText, BookOpen, CheckSquare, BookMarked, AlignLeft, Layers, Award, Gamepad2, ClipboardList, BarChart2, Grid3x3, MessageSquare, Mail, Layout } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { addHistoryResource } from "@/lib/history";

const formSchema = z.object({
  curriculum: z.nativeEnum(GenerateInputCurriculum),
  resourceType: z.nativeEnum(GenerateInputResourceType),
  grade: z.string().min(1, "Grade is required"),
  studentAge: z.string().optional(),
  englishLevel: z.string().optional(),
  topic: z.string().min(3, "Topic must be at least 3 characters"),
  lessonDuration: z.string().optional(),
  specialInstructions: z.string().optional(),
  studentName: z.string().optional(),
  numberOfItems: z.coerce.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const RESOURCE_TYPES = [
  { value: GenerateInputResourceType.Worksheet, label: "Worksheet", icon: FileText, premium: false },
  { value: GenerateInputResourceType.Lesson_Plan, label: "Lesson Plan", icon: BookOpen, premium: true },
  { value: GenerateInputResourceType.Quiz, label: "Quiz", icon: CheckSquare, premium: true },
  { value: GenerateInputResourceType.Reading_Passage, label: "Reading Passage", icon: BookMarked, premium: false },
  { value: GenerateInputResourceType.Vocabulary_List, label: "Vocabulary List", icon: AlignLeft, premium: false },
  { value: GenerateInputResourceType.Flashcards, label: "Flashcards", icon: Layers, premium: true },
  { value: GenerateInputResourceType.Certificate, label: "Certificate", icon: Award, premium: true },
  { value: GenerateInputResourceType.Classroom_Game, label: "Classroom Game", icon: Gamepad2, premium: true },
  { value: GenerateInputResourceType.Homework_Assignment, label: "Homework", icon: ClipboardList, premium: true },
  { value: GenerateInputResourceType.Assessment, label: "Assessment", icon: BarChart2, premium: true },
  { value: GenerateInputResourceType.Rubric, label: "Rubric", icon: Grid3x3, premium: true },
  { value: GenerateInputResourceType.Report_Comments, label: "Report Comments", icon: MessageSquare, premium: true },
  { value: GenerateInputResourceType.Parent_Letter, label: "Parent Letter", icon: Mail, premium: true },
  { value: GenerateInputResourceType.Classroom_Poster, label: "Classroom Poster", icon: Layout, premium: true },
];

const PREMIUM_RESOURCE_TYPES = RESOURCE_TYPES.filter((type) => type.premium).map((type) => type.value);

export default function Generate() {
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialTypeStr = searchParams.get('type');
  
  let initialType: GenerateInputResourceType = GenerateInputResourceType.Worksheet;
  if (initialTypeStr && Object.values(GenerateInputResourceType).includes(initialTypeStr as GenerateInputResourceType)) {
    initialType = initialTypeStr as GenerateInputResourceType;
  }

  const generateMutation = useGenerateResource();
  const createMutation = useCreateResource();
  const { profile, consumeGeneration, isStarter, upgradePlan } = useSubscription();
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [savedResource, setSavedResource] = useState<any>(null);
  const [selectedType, setSelectedType] = useState<GenerateInputResourceType>(initialType);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      curriculum: GenerateInputCurriculum.General_English,
      resourceType: initialType,
      grade: "",
      studentAge: "",
      englishLevel: "",
      topic: "",
      lessonDuration: "",
      specialInstructions: "",
      studentName: "",
      numberOfItems: 10,
    },
  });

  const handleTypeSelect = (type: GenerateInputResourceType) => {
    if (isStarter && PREMIUM_RESOURCE_TYPES.includes(type)) {
      toast({ title: "Premium generator", description: "Upgrade to Teacher Pro to access this generator.", variant: "default" });
      setIsUpgradeOpen(true);
      return;
    }

    setSelectedType(type);
    form.setValue('resourceType', type);
  };

  const isGenerationLocked = isStarter && PREMIUM_RESOURCE_TYPES.includes(selectedType);

  const onSubmit = (data: FormValues) => {
    if (isGenerationLocked) {
      toast({ title: "Premium generator", description: "Upgrade to Teacher Pro to generate this resource type.", variant: "destructive" });
      setIsUpgradeOpen(true);
      return;
    }

    if (isStarter && !SubscriptionService.canUseAiGeneration(profile)) {
      toast({ title: "Free generation limit reached", description: "Upgrade to Teacher Pro to keep generating resources.", variant: "destructive" });
      setIsUpgradeOpen(true);
      return;
    }

    generateMutation.mutate({ data }, {
      onSuccess: (result) => {
        if (isStarter) {
          consumeGeneration();
        }

        addHistoryResource({
          title: result.title || `${data.resourceType} for ${data.grade}`,
          resourceType: data.resourceType,
          curriculum: data.curriculum,
          grade: data.grade,
          topic: data.topic,
          language: data.curriculum || "English",
          content: result,
        });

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
      title: generatedContent.title,
      resourceType: data.resourceType,
      curriculum: data.curriculum,
      grade: data.grade,
      studentAge: data.studentAge || undefined,
      englishLevel: data.englishLevel || undefined,
      topic: data.topic,
      lessonDuration: data.lessonDuration || undefined,
      specialInstructions: data.specialInstructions || undefined,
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

  const needsDuration: GenerateInputResourceType[] = [
    GenerateInputResourceType.Lesson_Plan,
    GenerateInputResourceType.Worksheet,
    GenerateInputResourceType.Quiz,
    GenerateInputResourceType.Homework_Assignment,
    GenerateInputResourceType.Assessment,
  ];
  
  const showDuration = needsDuration.includes(selectedType);
  const needsStudentName = selectedType === GenerateInputResourceType.Certificate;

  const needsItemCount: GenerateInputResourceType[] = [
    GenerateInputResourceType.Flashcards,
    GenerateInputResourceType.Quiz,
    GenerateInputResourceType.Vocabulary_List,
    GenerateInputResourceType.Report_Comments,
  ];
  
  const showItemCount = needsItemCount.includes(selectedType);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-serif font-bold tracking-tight text-foreground">Generate Resource</h1>
        <p className="text-muted-foreground mt-2">Create targeted, professional materials tailored to your classroom.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] xl:grid-cols-[450px_1fr]">
        {/* Form Column */}
        <div className="space-y-6">
          <Card className="border border-border shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border pb-4">
              <CardTitle className="text-lg">Resource Type</CardTitle>
              <CardDescription>Select the tool you want to use.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 h-[300px] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-2 gap-2">
                {RESOURCE_TYPES.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType === type.value;
                  const isLocked = isStarter && type.premium;
                  return (
                    <div 
                      key={type.value}
                      onClick={() => handleTypeSelect(type.value)}
                      className={cn(
                        "flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all",
                        isSelected 
                          ? "border-primary bg-primary/5 text-primary shadow-sm" 
                          : "border-border bg-card hover:bg-muted/50 hover:border-primary/30",
                        isLocked ? "cursor-not-allowed opacity-70" : "cursor-pointer"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={cn("h-6 w-6 mb-2", isSelected ? "text-primary" : "text-muted-foreground")} />
                        {isLocked && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">Pro</span>}
                      </div>
                      <span className={cn("text-xs font-medium", isSelected ? "text-primary" : "text-foreground")}>{type.label}</span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-4 w-4 text-accent" />
                Parameters
              </CardTitle>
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
                          <Select onValueChange={field.onChange} value={field.value}>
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
                      name="grade"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Grade/Year</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Grade 8" {...field} className="bg-background" />
                          </FormControl>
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
                      name="englishLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>English Level <span className="text-muted-foreground font-normal">(Opt)</span></FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. B1 Intermediate" {...field} className="bg-background" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="studentAge"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Student Age <span className="text-muted-foreground font-normal">(Opt)</span></FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. 13-14" {...field} className="bg-background" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {(needsDuration || needsItemCount) && (
                    <div className="grid grid-cols-2 gap-4">
                      {needsDuration && (
                        <FormField
                          control={form.control}
                          name="lessonDuration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Duration <span className="text-muted-foreground font-normal">(Opt)</span></FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. 45 mins" {...field} className="bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                      {needsItemCount && (
                        <FormField
                          control={form.control}
                          name="numberOfItems"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Number of items <span className="text-muted-foreground font-normal">(Opt)</span></FormLabel>
                              <FormControl>
                                <Input type="number" min="1" max="50" {...field} className="bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                    </div>
                  )}

                  {needsStudentName && (
                    <FormField
                      control={form.control}
                      name="studentName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Student Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Alex Johnson" {...field} className="bg-background" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="specialInstructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Special Instructions <span className="text-muted-foreground font-normal">(Opt)</span></FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Any specific vocabulary to include, activities to avoid, cultural contexts..." 
                            className="min-h-[80px] resize-y bg-background" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {isGenerationLocked ? (
                    <div className="space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                      <p className="text-sm font-semibold text-foreground">This generator is reserved for Teacher Pro.</p>
                      <p className="text-sm text-muted-foreground">Unlock premium generators and unlimited usage with Teacher Pro.</p>
                      <Button type="button" className="w-full" onClick={() => setIsUpgradeOpen(true)}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Upgrade to Pro
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      type="submit" 
                      className="w-full h-14 text-base font-semibold group bg-primary hover:bg-primary/90 text-primary-foreground mt-2 shadow-md hover:shadow-lg transition-all"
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
                          Generate {RESOURCE_TYPES.find(t => t.value === selectedType)?.label}
                        </>
                      )}
                    </Button>
                  )}
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Output Column */}
        <div className="flex flex-col gap-6">
          {!generatedContent && !generateMutation.isPending && (
            <Card className="h-full min-h-[600px] flex items-center justify-center bg-card border-dashed border-2 border-border shadow-none">
              <div className="text-center p-8 max-w-sm">
                <div className="inline-flex items-center justify-center p-4 bg-muted rounded-full mb-4">
                  <Sparkles className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">Ready to generate</h3>
                <p className="text-sm text-muted-foreground">
                  Select a tool, fill out the parameters, and watch Lizzy craft a comprehensive resource in seconds.
                </p>
              </div>
            </Card>
          )}

          {generateMutation.isPending && (
            <Card className="h-full min-h-[600px] flex flex-col items-center justify-center bg-card border-border shadow-sm p-8">
              <Loader2 className="h-12 w-12 text-accent animate-spin mb-6" />
              <h3 className="text-xl font-serif font-medium text-foreground mb-2">Crafting your resource</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Analyzing curriculum standards, structuring content, and writing tailored materials for {form.getValues().grade || 'your class'}...
              </p>
              <div className="w-full max-w-xs bg-muted rounded-full h-2 mt-8 overflow-hidden">
                <div className="bg-secondary h-full rounded-full animate-[pulse_2s_ease-in-out_infinite] w-[60%]"></div>
              </div>
            </Card>
          )}

          {generatedContent && !generateMutation.isPending && (
            <>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card p-4 rounded-xl border border-border shadow-sm sticky top-20 z-10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Generation Complete</p>
                    <p className="text-xs text-muted-foreground">Review your content before saving.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Button variant="outline" className="flex-1 sm:flex-none bg-background hover:bg-muted" onClick={() => window.print()}>
                    <Download className="mr-2 h-4 w-4" />
                    Print / PDF
                  </Button>
                  <Button 
                    className="flex-1 sm:flex-none bg-secondary hover:bg-secondary/90 text-primary-foreground"
                    onClick={handleSave} 
                    disabled={createMutation.isPending || !!savedResource}
                  >
                    {createMutation.isPending ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : savedResource ? (
                      <Check className="mr-2 h-4 w-4" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    {savedResource ? "Saved!" : "Save to Library"}
                  </Button>
                </div>
              </div>

              <div className="shadow-xl rounded-xl overflow-hidden border border-border bg-card">
                <ResourceViewer content={generatedContent} />
              </div>
            </>
          )}
        </div>
      </div>

      <UpgradeModal open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen} defaultPlan="teacher_pro_monthly" onSelectPlan={(planId) => upgradePlan(planId)} />
    </div>
  );
}