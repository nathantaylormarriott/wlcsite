import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation, useParams } from "wouter";
import { 
  ArrowLeft, 
  Clock, 
  Target, 
  Package, 
  Layout,
  BookOpen,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User as UserType, FacilitatorModuleContent, FacilitatorModuleCompletion } from "@shared/schema";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function FacilitatorModule() {
  const { weekNumber } = useParams<{ weekNumber: string }>();
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<UserType | null>(null);
  const { toast } = useToast();
  const weekNum = parseInt(weekNumber || "1", 10);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.role === "facilitator") {
        setUser(parsed);
      } else {
        setLocation("/login");
      }
    } else {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data: module, isLoading: moduleLoading } = useQuery<FacilitatorModuleContent>({
    queryKey: ["/api/facilitator-modules", weekNum],
    enabled: !!weekNum,
  });

  const { data: completions = [] } = useQuery<FacilitatorModuleCompletion[]>({
    queryKey: ["/api/facilitators", user?.id, "completions"],
    enabled: !!user?.id,
  });

  const isCompleted = completions.some(c => c.weekNumber === weekNum);

  const completionMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/facilitator-completions", {
        facilitatorId: user?.id,
        weekNumber: weekNum,
      });
    },
    onSuccess: () => {
      toast({
        title: "Module Completed",
        description: `Week ${weekNum} has been marked as completed.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/facilitators", user?.id, "completions"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to mark module as completed.",
        variant: "destructive",
      });
    },
  });

  if (!user || moduleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F8F8F8] to-white">
        <Loader2 className="h-8 w-8 animate-spin text-[#457B9D]" />
      </div>
    );
  }

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F8F8F8] to-white">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Module Not Found</h2>
          <Link href="/facilitator">
            <Button variant="outline">Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F8F8] to-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          <Link href="/facilitator">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <p className="text-xs text-slate-500 uppercase tracking-wide">{module.month}</p>
            <h1 className="font-semibold text-slate-900">Week {weekNum}: {module.title}</h1>
          </div>
          {isCompleted && (
            <Badge className="bg-green-100 text-green-700 border-green-200">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Completed
            </Badge>
          )}
        </div>
      </header>

      <motion.main 
        className="max-w-5xl mx-auto px-4 sm:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-[#457B9D]/10 to-[#457B9D]/5">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#457B9D] flex items-center justify-center">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="font-semibold text-slate-800">{module.duration}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-[#A8DADC]/20 to-[#A8DADC]/5">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#A8DADC] flex items-center justify-center">
                <Target className="h-5 w-5 text-[#457B9D]" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Learning Outcomes</p>
                <p className="font-semibold text-slate-800">{module.learningOutcomes.length} outcomes</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-[#E6A697]/20 to-[#E6A697]/5">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E6A697] flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Session Sections</p>
                <p className="font-semibold text-slate-800">{module.sessionBreakdown.length} sections</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-lg rounded-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-[#457B9D] to-[#3d6d8c] text-white">
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Learning Outcomes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {module.learningOutcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#457B9D]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-[#457B9D]">{index + 1}</span>
                    </div>
                    <span className="text-slate-700">{outcome}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-0 shadow-lg rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="h-5 w-5 text-[#457B9D]" />
                Materials Needed
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <ul className="space-y-2">
                {module.materialsNeeded.map((material, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E6A697]" />
                    {material}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <Layout className="h-5 w-5 text-[#457B9D]" />
                Room Setup
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <ul className="space-y-2">
                {module.roomSetup.map((setup, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#A8DADC]" />
                    {setup}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-lg rounded-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white">
              <CardTitle>About This Session</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div>
                <p className="text-slate-700 leading-relaxed">{module.aboutSession.description}</p>
              </div>
              
              <Separator />
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">What We Want Participants To:</h4>
                <ul className="space-y-2">
                  {module.aboutSession.whatWeWant.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Session Flow:</h4>
                <ul className="space-y-2">
                  {module.aboutSession.sessionFlow.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-[#457B9D]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-[#457B9D]">{index + 1}</span>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Facilitation Style:</h4>
                <ul className="space-y-2">
                  {module.aboutSession.facilitationStyle.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E6A697] mt-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Session Breakdown</h2>
          <div className="space-y-6">
            {module.sessionBreakdown.map((section, index) => (
              <Card key={index} className="border-0 shadow-lg rounded-xl overflow-hidden">
                <CardHeader className="bg-slate-50 border-b">
                  <CardTitle className="text-lg flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {section.facilitatorScript && (
                    <div className="bg-[#457B9D]/5 border-l-4 border-[#457B9D] p-4 rounded-r-lg">
                      <p className="text-xs uppercase tracking-wide text-[#457B9D] font-semibold mb-2">Facilitator Script</p>
                      <p className="text-slate-700 italic">"{section.facilitatorScript}"</p>
                    </div>
                  )}

                  {section.content.length > 0 && (
                    <div>
                      <ul className="space-y-2">
                        {section.content.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {section.activities && section.activities.length > 0 && (
                    <div className="bg-[#A8DADC]/10 p-4 rounded-lg">
                      <p className="text-xs uppercase tracking-wide text-[#457B9D] font-semibold mb-3">Activities</p>
                      {section.activities.map((activity, i) => (
                        <div key={i} className="mb-3 last:mb-0">
                          <p className="font-medium text-slate-800 mb-1">{activity.name}</p>
                          <ul className="space-y-1">
                            {activity.instructions.map((instruction, j) => (
                              <li key={j} className="text-sm text-slate-600 pl-4">- {instruction}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.discussionQuestions && section.discussionQuestions.length > 0 && (
                    <div className="bg-[#E6A697]/10 p-4 rounded-lg">
                      <p className="text-xs uppercase tracking-wide text-[#E6A697] font-semibold mb-3">Discussion Questions</p>
                      <ul className="space-y-2">
                        {section.discussionQuestions.map((question, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                            <span className="font-semibold text-[#E6A697]">Q{i + 1}:</span>
                            {question}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {section.journalPrompt && (
                    <div className="bg-gradient-to-r from-[#d98bb8]/10 to-[#e7a3b8]/10 p-4 rounded-lg border border-[#d98bb8]/20">
                      <p className="text-xs uppercase tracking-wide text-[#d98bb8] font-semibold mb-2">Journal Prompt</p>
                      <p className="text-slate-700 font-medium">"{section.journalPrompt}"</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="sticky bottom-4 z-40">
          <Card className="border-0 shadow-xl rounded-xl bg-white/95 backdrop-blur-sm">
            <CardContent className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-800">Week {weekNum}: {module.title}</p>
                <p className="text-sm text-slate-500">
                  {isCompleted ? "You have completed this module" : "Mark as completed when finished"}
                </p>
              </div>
              {isCompleted ? (
                <Badge className="bg-green-100 text-green-700 border-green-200 px-4 py-2">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Completed
                </Badge>
              ) : (
                <Button
                  onClick={() => completionMutation.mutate()}
                  disabled={completionMutation.isPending}
                  className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c77aa7] hover:to-[#d692a7] text-white border-2 border-white shadow-lg"
                  data-testid="button-complete-module"
                >
                  {completionMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Mark as Completed
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.main>
    </div>
  );
}
