import { GeneratedContent } from "@workspace/api-client-react";
import { BookOpen, CheckCircle, Clock, FileText, Info, GraduationCap, LayoutList } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface ResourceViewerProps {
  content: GeneratedContent;
}

export function ResourceViewer({ content }: ResourceViewerProps) {
  if (!content) return null;

  return (
    <div className="bg-card text-card-foreground print:bg-white print:text-black">
      {/* Document Header */}
      <div className="bg-primary text-primary-foreground p-8 md:p-12 text-center relative overflow-hidden print:bg-white print:text-black print:border-b-2 print:border-black print:p-6">
        <div className="absolute top-0 left-0 w-full h-1 bg-accent print:hidden"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">{content.title}</h1>
          <div className="flex items-center justify-center gap-2 text-primary-foreground/80 font-medium print:text-gray-600">
            <GraduationCap className="h-5 w-5" />
            <span>English With Lizzy™ Premium Resource</span>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-12 space-y-12 max-w-4xl mx-auto">
        
        {/* Objectives & Teacher Notes (Teacher Only) */}
        <div className="bg-muted/50 p-6 rounded-xl border border-muted-border print:border-gray-300 print:bg-gray-50">
          <div className="flex items-center gap-2 mb-4 text-secondary">
            <Info className="h-5 w-5" />
            <h2 className="text-lg font-bold uppercase tracking-wider">Teacher Information</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-accent" /> Learning Objectives
              </h3>
              <ul className="space-y-2">
                {content.objectives.map((obj, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-secondary mt-0.5">•</span> {obj}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <LayoutList className="h-4 w-4 text-accent" /> Teacher Notes
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {content.teacherNotes}
              </p>
            </div>
          </div>
        </div>

        <Separator className="print:bg-black" />

        {/* Vocabulary Section */}
        {content.vocabulary && content.vocabulary.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary text-primary-foreground h-10 w-10 rounded-lg flex items-center justify-center shadow-sm">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-primary">Key Vocabulary</h2>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {content.vocabulary.map((v, i) => (
                <div key={i} className="bg-card border border-border p-4 rounded-lg shadow-sm print:border-gray-300">
                  <h4 className="font-bold text-lg text-secondary mb-1">{v.word}</h4>
                  <p className="text-sm text-foreground font-medium mb-2">{v.definition}</p>
                  {v.example && (
                    <p className="text-sm text-muted-foreground italic border-l-2 border-accent pl-3">
                      "{v.example}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Activities Section */}
        {content.activities && content.activities.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary text-primary-foreground h-10 w-10 rounded-lg flex items-center justify-center shadow-sm">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-primary">Activities & Exercises</h2>
            </div>

            {content.activities.map((activity, i) => (
              <div key={i} className="relative pl-6 md:pl-10 pb-8 last:pb-0 border-l-2 border-muted-border print:border-gray-300">
                <div className="absolute top-0 left-[-17px] h-8 w-8 bg-background border-2 border-secondary rounded-full flex items-center justify-center font-bold text-secondary text-sm print:border-black print:text-black">
                  {i + 1}
                </div>
                
                <div className="mb-4">
                  <div className="flex flex-wrap items-baseline gap-3 mb-2">
                    <h3 className="text-xl font-bold text-foreground">{activity.title}</h3>
                    {activity.duration && (
                      <span className="inline-flex items-center text-xs font-semibold bg-secondary/10 text-secondary px-2 py-1 rounded-md">
                        <Clock className="h-3 w-3 mr-1" /> {activity.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground italic">{activity.description}</p>
                </div>

                <div className="space-y-3">
                  {activity.instructions.map((inst, j) => (
                    <div key={j} className="flex gap-3">
                      <div className="text-accent font-bold select-none">{String.fromCharCode(97 + j)}.</div>
                      <p className="text-foreground leading-relaxed">{inst}</p>
                    </div>
                  ))}
                </div>
                
                {/* Visual space for writing on printouts */}
                <div className="mt-6 space-y-8 hidden print:block">
                  <div className="border-b border-gray-300 w-full pt-6"></div>
                  <div className="border-b border-gray-300 w-full pt-6"></div>
                  <div className="border-b border-gray-300 w-full pt-6"></div>
                </div>
              </div>
            ))}
          </section>
        )}

        <Separator className="print:bg-black" />

        {/* Assessment & Homework */}
        <div className="grid md:grid-cols-2 gap-8">
          {content.assessment && (
            <section className="bg-card border border-border p-6 rounded-xl print:border-gray-400">
              <h3 className="text-lg font-bold text-primary mb-3">Assessment</h3>
              <p className="text-foreground leading-relaxed whitespace-pre-wrap text-sm">{content.assessment}</p>
            </section>
          )}
          
          {content.homework && (
            <section className="bg-card border border-border p-6 rounded-xl print:border-gray-400">
              <h3 className="text-lg font-bold text-primary mb-3">Homework / Extension</h3>
              <p className="text-foreground leading-relaxed whitespace-pre-wrap text-sm">{content.homework}</p>
            </section>
          )}
        </div>

      </div>
    </div>
  );
}