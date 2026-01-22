import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation, useParams } from "wouter";
import { 
  ArrowLeft, 
  BookOpen, 
  Lightbulb,
  PenLine,
  Target,
  Send,
  Loader2,
  CheckCircle2,
  Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { User as UserType, ModuleContent, ModuleSubmission, QuestionItem } from "@shared/schema";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function ParticipantModule() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const params = useParams<{ weekNumber: string }>();
  const weekNumber = parseInt(params.weekNumber || "1", 10);
  
  const [user, setUser] = useState<UserType | null>(null);
  const [leadershipAnswers, setLeadershipAnswers] = useState<Record<string, any>>({});
  const [advocacyAnswers, setAdvocacyAnswers] = useState<Record<string, any>>({});
  const [journalEntry, setJournalEntry] = useState("");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const initialLoadRef = useRef(true);

  const getDraftKey = useCallback((userId: number) => `draft_week_${weekNumber}_user_${userId}`, [weekNumber]);

  // Load draft from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.role === "participant") {
        setUser(parsed);
        // Load draft if exists
        const draftKey = `draft_week_${weekNumber}_user_${parsed.id}`;
        const draft = localStorage.getItem(draftKey);
        if (draft) {
          try {
            const draftData = JSON.parse(draft);
            if (draftData.leadershipAnswers) setLeadershipAnswers(draftData.leadershipAnswers);
            if (draftData.advocacyAnswers) setAdvocacyAnswers(draftData.advocacyAnswers);
            if (draftData.journalEntry) setJournalEntry(draftData.journalEntry);
          } catch (e) {
            console.error("Failed to load draft");
          }
        }
      } else {
        setLocation("/login");
      }
    } else {
      setLocation("/login");
    }
  }, [setLocation, weekNumber]);

  // Auto-save to localStorage with debounce
  const saveDraft = useCallback(() => {
    if (!user || initialLoadRef.current) return;
    
    setSaveStatus("saving");
    const draftData = {
      leadershipAnswers,
      advocacyAnswers,
      journalEntry,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(getDraftKey(user.id), JSON.stringify(draftData));
    
    setTimeout(() => setSaveStatus("saved"), 300);
    setTimeout(() => setSaveStatus("idle"), 2000);
  }, [user, leadershipAnswers, advocacyAnswers, journalEntry, getDraftKey]);

  // Debounced auto-save
  useEffect(() => {
    if (initialLoadRef.current) {
      initialLoadRef.current = false;
      return;
    }
    
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    saveTimeoutRef.current = setTimeout(saveDraft, 1000);
    
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [leadershipAnswers, advocacyAnswers, journalEntry, saveDraft]);

  const { data: module, isLoading: moduleLoading } = useQuery<ModuleContent>({
    queryKey: ["/api/modules", weekNumber],
    enabled: !!weekNumber,
  });

  const { data: existingSubmission } = useQuery<ModuleSubmission>({
    queryKey: ["/api/users", user?.id, "submissions", weekNumber],
    enabled: !!user?.id && !!weekNumber,
  });

  // Populate form with existing submission data when viewing completed weeks
  useEffect(() => {
    if (existingSubmission) {
      if (existingSubmission.leadershipGrowth) {
        setLeadershipAnswers(existingSubmission.leadershipGrowth as Record<string, any>);
      }
      if (existingSubmission.advocacyProject) {
        setAdvocacyAnswers(existingSubmission.advocacyProject as Record<string, any>);
      }
      if (existingSubmission.journalEntry) {
        setJournalEntry(existingSubmission.journalEntry);
      }
    }
  }, [existingSubmission]);

  const submitMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/submissions", data);
      return res.json();
    },
    onSuccess: () => {
      // Clear draft on successful submission
      if (user) {
        localStorage.removeItem(getDraftKey(user.id));
      }
      queryClient.invalidateQueries({ queryKey: ["/api/users", user?.id, "submissions"] });
      toast({
        title: "Submission Successful!",
        description: "Your answers have been submitted. Week " + (weekNumber + 1) + " is now unlocked.",
      });
      setLocation("/participant");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit answers",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!user) return;
    
    submitMutation.mutate({
      userId: user.id,
      weekNumber,
      leadershipGrowth: leadershipAnswers,
      advocacyProject: advocacyAnswers,
      journalEntry,
    });
  };

  const renderQuestion = (
    question: QuestionItem, 
    answers: Record<string, any>, 
    setAnswers: (val: Record<string, any>) => void,
    prefix: string
  ) => {
    const value = answers[question.id];

    switch (question.type) {
      case "text":
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={`${prefix}-${question.id}`} className="text-slate-700 font-medium">
              {question.question}
            </Label>
            <Input
              id={`${prefix}-${question.id}`}
              value={value || ""}
              onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
              disabled={!!existingSubmission}
              data-testid={`input-${prefix}-${question.id}`}
            />
          </div>
        );
      
      case "textarea":
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={`${prefix}-${question.id}`} className="text-slate-700 font-medium">
              {question.question}
            </Label>
            <Textarea
              id={`${prefix}-${question.id}`}
              value={value || ""}
              onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
              rows={4}
              disabled={!!existingSubmission}
              data-testid={`textarea-${prefix}-${question.id}`}
            />
          </div>
        );
      
      case "checkbox":
        return (
          <div key={question.id} className="space-y-3">
            <Label className="text-slate-700 font-medium">{question.question}</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {question.options?.map((option) => {
                const checked = Array.isArray(value) ? value.includes(option) : false;
                return (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${prefix}-${question.id}-${option}`}
                      checked={checked}
                      onCheckedChange={(checked) => {
                        const current = Array.isArray(value) ? value : [];
                        if (checked) {
                          setAnswers({ ...answers, [question.id]: [...current, option] });
                        } else {
                          setAnswers({ ...answers, [question.id]: current.filter((v: string) => v !== option) });
                        }
                      }}
                      disabled={!!existingSubmission}
                      data-testid={`checkbox-${prefix}-${question.id}-${option}`}
                    />
                    <label 
                      htmlFor={`${prefix}-${question.id}-${option}`}
                      className="text-sm text-slate-600 cursor-pointer"
                    >
                      {option}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        );
      
      case "scale":
        const min = question.min ?? 0;
        const max = question.max ?? 10;
        const scaleValue = value ?? min;
        return (
          <div key={question.id} className="space-y-3">
            <Label className="text-slate-700 font-medium">{question.question}</Label>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500">{min}</span>
              <Slider
                value={[scaleValue]}
                onValueChange={(vals) => setAnswers({ ...answers, [question.id]: vals[0] })}
                min={min}
                max={max}
                step={1}
                disabled={!!existingSubmission}
                className="flex-1"
                data-testid={`slider-${prefix}-${question.id}`}
              />
              <span className="text-sm text-slate-500">{max}</span>
              <span className="text-lg font-bold text-[#457B9D] w-8 text-center">{scaleValue}</span>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  if (!user || moduleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]">
        <Loader2 className="h-8 w-8 animate-spin text-[#457B9D]" />
      </div>
    );
  }

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]">
        <p className="text-slate-600">Module not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F8F8] to-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          <Link href="/participant">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <p className="font-bold text-slate-900">Week {weekNumber}</p>
            <p className="text-sm text-slate-500">{module.tagline}</p>
          </div>
          {existingSubmission && (
            <div className="ml-auto flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm font-medium">Completed</span>
            </div>
          )}
        </div>
      </header>

      <motion.main 
        className="max-w-4xl mx-auto px-4 sm:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-[#A8DADC] via-[#c5e8e9] to-[#E6A697]/30 rounded-2xl overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-slate-800">{module.title}</h1>
              <p className="text-slate-700 leading-relaxed">{module.intention}</p>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
            <CardHeader className="bg-[#A8DADC]/20 border-b border-slate-100">
              <CardTitle className="flex items-center gap-3 text-slate-900">
                <div className="p-2 bg-[#A8DADC]/30 rounded-lg">
                  <Lightbulb className="h-5 w-5 text-[#457B9D]" />
                </div>
                What I Learned This Week
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-2">
                {module.whatILearned.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-[#457B9D] font-bold">•</span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.section>

        {module.leadershipGrowthQuestions.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#d98bb8]/10 to-[#e7a3b8]/10 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-gradient-to-br from-[#d98bb8]/30 to-[#e7a3b8]/30 rounded-lg">
                    <BookOpen className="h-5 w-5 text-[#d98bb8]" />
                  </div>
                  My Leadership Growth
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.leadershipGrowthQuestions.map((q) => 
                  renderQuestion(q, leadershipAnswers, setLeadershipAnswers, "leadership")
                )}
              </CardContent>
            </Card>
          </motion.section>
        )}

        {module.advocacyProjectQuestions.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-[#E6A697]/10 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-[#E6A697]/30 rounded-lg">
                    <Target className="h-5 w-5 text-[#E6A697]" />
                  </div>
                  My Advocacy Project
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.advocacyProjectQuestions.map((q) => 
                  renderQuestion(q, advocacyAnswers, setAdvocacyAnswers, "advocacy")
                )}
              </CardContent>
            </Card>
          </motion.section>
        )}

        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
            <CardHeader className="bg-[#457B9D]/10 border-b border-slate-100">
              <CardTitle className="flex items-center gap-3 text-slate-900">
                <div className="p-2 bg-[#457B9D]/20 rounded-lg">
                  <PenLine className="h-5 w-5 text-[#457B9D]" />
                </div>
                Your Journal Entry
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-slate-700 font-medium italic">"{module.journalPrompt}"</p>
              <Textarea
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                rows={6}
                placeholder="Write freely..."
                disabled={!!existingSubmission}
                data-testid="textarea-journal"
              />
            </CardContent>
          </Card>
        </motion.section>

        {!existingSubmission && (
          <motion.section variants={itemVariants} className="space-y-3">
            {saveStatus !== "idle" && (
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                {saveStatus === "saving" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving draft...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 text-green-500" />
                    <span className="text-green-600">Draft saved</span>
                  </>
                )}
              </div>
            )}
            <Button
              onClick={handleSubmit}
              disabled={submitMutation.isPending}
              className="w-full bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white rounded-full h-12 text-lg font-semibold"
              data-testid="button-submit-module"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2" />
                  Submit & Unlock Next Week
                </>
              )}
            </Button>
          </motion.section>
        )}
      </motion.main>
    </div>
  );
}
