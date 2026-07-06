import { GeneratedContent } from "@workspace/api-client-react";
import {
  BookOpen,
  Check,
  CheckCircle,
  Clock,
  FileText,
  Info,
  GraduationCap,
  LayoutList,
  Copy,
  Award
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ResourceViewerProps {
  content: GeneratedContent;
}

export function ResourceViewer({ content }: ResourceViewerProps) {
  const [copied, setCopied] = useState(false);

  if (!content) return null;

  const copyToClipboard = () => {
    // Basic text extraction for clipboard
    const text = [
      content.title,
      content.objectives?.length ? `Objectives:\n${content.objectives.map(o => `- ${o}`).join('\n')}` : '',
      content.teacherNotes ? `Teacher Notes:\n${content.teacherNotes}` : '',
      content.activities?.length ? `Activities:\n${content.activities.map(a => `${a.title}\n${a.description}\n${a.instructions.join('\n')}`).join('\n\n')}` : '',
      content.vocabulary?.length ? `Vocabulary:\n${content.vocabulary.map(v => `${v.word}: ${v.definition}`).join('\n')}` : '',
      content.assessment ? `Assessment:\n${content.assessment}` : '',
      content.homework ? `Homework:\n${content.homework}` : '',
      content.rubricCriteria?.length ? `Rubric:\n${content.rubricCriteria.map(r => `${r.criterion}: Exc: ${r.excellent}`).join('\n')}` : '',
      content.certificateText ? `Certificate:\n${content.certificateText}` : '',
      content.reportComments?.length ? `Report Comments:\n${content.reportComments.join('\n\n')}` : '',
      content.letterBody ? `Letter:\n${content.letterBody}` : '',
      content.gameRules ? `Game Rules:\n${content.gameRules}` : ''
    ].filter(Boolean).join('\n\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderFlashcards = () => (
    <div className="grid sm:grid-cols-2 gap-6">
      {content.flashcards?.map((card, i) => (
        <div key={i} className="border-2 border-border rounded-xl aspect-[3/2] flex flex-col group perspective-1000 print:aspect-auto print:border-black print:mb-4">
          <div className="relative w-full h-full text-center transition-transform duration-500 transform-style-3d group-hover:rotate-y-180 print:transform-none">
            {/* Front */}
            <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 bg-card print:relative print:border-b-2 print:border-black print:pb-2">
              <h3 className="text-3xl font-bold text-primary">{card.front}</h3>
            </div>
            {/* Back */}
            <div className="absolute w-full h-full backface-hidden flex items-center justify-center p-6 bg-muted/50 rotate-y-180 print:relative print:rotate-y-0 print:pt-2 print:bg-white">
              <p className="text-xl font-medium text-foreground">{card.back}</p>
              {card.hint && <p className="absolute bottom-4 left-0 right-0 text-sm text-muted-foreground italic print:hidden">Hint: {card.hint}</p>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderRubric = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-border print:border-black">
        <thead>
          <tr className="bg-primary/10 print:bg-gray-100">
            <th className="border border-border print:border-black p-3 text-left font-bold w-1/5">Criteria</th>
            <th className="border border-border print:border-black p-3 text-left font-bold w-1/5">Excellent (4)</th>
            <th className="border border-border print:border-black p-3 text-left font-bold w-1/5">Good (3)</th>
            <th className="border border-border print:border-black p-3 text-left font-bold w-1/5">Satisfactory (2)</th>
            <th className="border border-border print:border-black p-3 text-left font-bold w-1/5">Needs Improvement (1)</th>
          </tr>
        </thead>
        <tbody>
          {content.rubricCriteria?.map((row, i) => (
            <tr key={i} className="bg-card print:bg-white">
              <td className="border border-border print:border-black p-3 font-semibold text-primary align-top">
                {row.criterion}
                {row.weight && <span className="block text-xs text-muted-foreground mt-1 font-normal">Weight: {row.weight}%</span>}
              </td>
              <td className="border border-border print:border-black p-3 text-sm align-top">{row.excellent}</td>
              <td className="border border-border print:border-black p-3 text-sm align-top">{row.good}</td>
              <td className="border border-border print:border-black p-3 text-sm align-top">{row.satisfactory}</td>
              <td className="border border-border print:border-black p-3 text-sm align-top">{row.needsImprovement}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderCertificate = () => (
    <div className="border-[12px] border-double border-secondary/30 p-2 bg-card print:border-black print:bg-white text-center">
      <div className="border-4 border-primary/20 p-12 print:border-black flex flex-col items-center justify-center min-h-[500px]">
        <Award className="h-20 w-20 text-accent mb-6" />
        <h1 className="text-5xl font-serif font-bold text-primary mb-2 uppercase tracking-widest">Certificate</h1>
        <h2 className="text-2xl font-serif text-secondary mb-12">of Achievement</h2>
        
        <p className="text-lg text-foreground mb-4">This certifies that</p>
        <div className="border-b-2 border-foreground w-3/4 pb-2 mb-8">
          <h3 className="text-4xl font-serif font-bold text-foreground">Student Name</h3>
        </div>
        
        <p className="text-xl text-foreground max-w-2xl leading-relaxed italic mb-16">
          {content.certificateText || "Has successfully completed the requirements."}
        </p>
        
        <div className="flex justify-between w-full max-w-2xl px-8 mt-auto">
          <div className="text-center w-48">
            <div className="border-b border-foreground h-8 mb-2"></div>
            <p className="text-sm font-semibold uppercase">Date</p>
          </div>
          <div className="text-center w-48">
            <div className="border-b border-foreground h-8 mb-2"></div>
            <p className="text-sm font-semibold uppercase">Signature</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReportComments = () => (
    <div className="space-y-6">
      {content.reportComments?.map((comment, i) => (
        <div key={i} className="bg-card border border-border p-5 rounded-lg flex gap-4 print:border-black">
          <div className="font-bold text-secondary text-lg mt-0.5">{i + 1}.</div>
          <p className="text-foreground leading-relaxed">{comment}</p>
        </div>
      ))}
    </div>
  );

  const renderParentLetter = () => (
    <div className="bg-card border border-border p-10 md:p-16 shadow-inner print:shadow-none print:border-none print:p-0">
      <div className="whitespace-pre-wrap font-serif text-lg leading-loose text-foreground">
        {content.letterBody}
      </div>
    </div>
  );

  const renderPosters = () => (
    <div className="grid gap-12">
      {content.posterSections?.map((section, i) => (
        <div key={i} className="bg-primary/5 border-[8px] border-primary/20 p-8 md:p-16 text-center rounded-2xl print:border-black print:rounded-none break-inside-avoid">
          <h2 className="text-4xl md:text-6xl font-black text-primary mb-8 uppercase tracking-wide">{section.heading}</h2>
          <p className="text-2xl md:text-4xl font-bold text-secondary leading-tight whitespace-pre-wrap">{section.content}</p>
        </div>
      ))}
    </div>
  );

  const renderStandardContent = () => (
    <>
      {/* Objectives & Teacher Notes (Teacher Only) */}
      {(content.objectives?.length > 0 || content.teacherNotes) && (
        <div className="bg-muted/50 p-6 rounded-xl border border-muted-border print:border-gray-300 print:bg-gray-50 mb-8">
          <div className="flex items-center gap-2 mb-4 text-secondary">
            <Info className="h-5 w-5" />
            <h2 className="text-lg font-bold uppercase tracking-wider">Teacher Information</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {content.objectives?.length > 0 && (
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
            )}
            {content.teacherNotes && (
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <LayoutList className="h-4 w-4 text-accent" /> Teacher Notes
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {content.teacherNotes}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Vocabulary Section */}
      {content.vocabulary && content.vocabulary.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary text-primary-foreground h-10 w-10 rounded-lg flex items-center justify-center shadow-sm print:bg-white print:text-black print:border print:border-black">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primary print:text-black">Key Vocabulary</h2>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {content.vocabulary.map((v, i) => (
              <div key={i} className="bg-card border border-border p-4 rounded-lg shadow-sm print:border-gray-300">
                <h4 className="font-bold text-lg text-secondary mb-1 print:text-black">{v.word}</h4>
                <p className="text-sm text-foreground font-medium mb-2">{v.definition}</p>
                {v.example && (
                  <p className="text-sm text-muted-foreground italic border-l-2 border-accent pl-3 print:border-black">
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
        <section className="space-y-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary text-primary-foreground h-10 w-10 rounded-lg flex items-center justify-center shadow-sm print:bg-white print:text-black print:border print:border-black">
              <FileText className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primary print:text-black">Activities & Exercises</h2>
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
                    <span className="inline-flex items-center text-xs font-semibold bg-secondary/10 text-secondary px-2 py-1 rounded-md print:bg-white print:text-black print:border print:border-black">
                      <Clock className="h-3 w-3 mr-1" /> {activity.duration}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground italic">{activity.description}</p>
              </div>

              <div className="space-y-3">
                {activity.instructions.map((inst, j) => (
                  <div key={j} className="flex gap-3">
                    <div className="text-accent font-bold select-none print:text-black">{String.fromCharCode(97 + j)}.</div>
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

      {/* Game Rules */}
      {content.gameRules && (
        <section className="mb-12">
          <div className="bg-accent/10 border border-accent/20 p-6 rounded-xl print:bg-white print:border-black">
            <h3 className="text-xl font-bold text-accent mb-4 print:text-black">Game Rules & Setup</h3>
            <p className="text-foreground leading-relaxed whitespace-pre-wrap">{content.gameRules}</p>
          </div>
        </section>
      )}

      {/* Assessment & Homework */}
      {(content.assessment || content.homework) && (
        <>
          <Separator className="print:bg-black mb-8" />
          <div className="grid md:grid-cols-2 gap-8">
            {content.assessment && (
              <section className="bg-card border border-border p-6 rounded-xl print:border-gray-400 break-inside-avoid">
                <h3 className="text-lg font-bold text-primary mb-3 print:text-black">Assessment</h3>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap text-sm">{content.assessment}</p>
              </section>
            )}
            
            {content.homework && (
              <section className="bg-card border border-border p-6 rounded-xl print:border-gray-400 break-inside-avoid">
                <h3 className="text-lg font-bold text-primary mb-3 print:text-black">Homework / Extension</h3>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap text-sm">{content.homework}</p>
              </section>
            )}
          </div>
        </>
      )}
    </>
  );

  return (
    <div className="bg-card text-card-foreground print:bg-white print:text-black relative">
      <Button 
        variant="outline" 
        size="icon" 
        className="absolute top-4 right-4 z-20 print:hidden bg-background/80 hover:bg-background"
        onClick={copyToClipboard}
        title="Copy Content to Clipboard"
      >
        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
      </Button>

      {/* Document Header */}
      {(!content.certificateText && !content.posterSections) && (
        <div className="bg-primary text-primary-foreground p-8 md:p-12 text-center relative overflow-hidden print:bg-white print:text-black print:border-b-2 print:border-black print:p-6">
          <div className="absolute top-0 left-0 w-full h-1 bg-accent print:hidden"></div>
          <div className="relative z-10">
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">{content.title}</h1>
            <div className="flex items-center justify-center gap-2 text-primary-foreground/80 font-medium print:text-gray-600">
              <GraduationCap className="h-5 w-5 print:hidden" />
              <span>English With Lizzy™</span>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 md:p-12 max-w-5xl mx-auto print:p-0 print:pt-6">
        {content.flashcards?.length ? renderFlashcards() :
         content.rubricCriteria?.length ? renderRubric() :
         content.certificateText ? renderCertificate() :
         content.reportComments?.length ? renderReportComments() :
         content.letterBody ? renderParentLetter() :
         content.posterSections?.length ? renderPosters() :
         renderStandardContent()
        }
      </div>
    </div>
  );
}