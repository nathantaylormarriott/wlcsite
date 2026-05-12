import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation, useParams } from "wouter";
import { 
  ArrowLeft, 
  BookOpen, 
  Lightbulb,
  PenLine,
  Target,
  User,
  Calendar,
  Loader2,
  ClipboardList,
  BarChart3,
  Award,
  CheckSquare,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User as UserType, ModuleContent, ModuleSubmission } from "@shared/schema";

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

export default function SubmissionView() {
  const [, setLocation] = useLocation();
  const params = useParams<{ userId: string; weekNumber: string }>();
  const userId = parseInt(params.userId || "0", 10);
  const weekNumber = parseInt(params.weekNumber || "1", 10);
  
  const [viewer, setViewer] = useState<UserType | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.role === "facilitator" || parsed.role === "admin") {
        setViewer(parsed);
      } else {
        setLocation("/login");
      }
    } else {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data: participant, isLoading: userLoading } = useQuery<UserType>({
    queryKey: ["/api/users", userId],
    enabled: !!userId,
  });

  const { data: module, isLoading: moduleLoading } = useQuery<ModuleContent>({
    queryKey: ["/api/modules", weekNumber],
    enabled: !!weekNumber,
  });

  const { data: submission, isLoading: submissionLoading } = useQuery<ModuleSubmission>({
    queryKey: ["/api/users", userId, "submissions", weekNumber],
    enabled: !!userId && !!weekNumber,
  });

  const isLoading = userLoading || moduleLoading || submissionLoading;

  const getBackPath = () => {
    if (viewer?.role === "admin") return "/admin";
    return "/facilitator";
  };

  const renderAnswer = (questionId: string, answers: Record<string, any> | null, type: string) => {
    if (!answers) return <span className="text-slate-400 italic">No response</span>;
    
    const value = answers[questionId];
    if (value === undefined || value === null || value === "") {
      return <span className="text-slate-400 italic">No response</span>;
    }

    if (Array.isArray(value)) {
      if (value.length === 0) {
        return <span className="text-slate-400 italic">No selection</span>;
      }
      return (
        <ul className="list-disc list-inside text-slate-700">
          {value.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
    }

    if (typeof value === "number") {
      return <span className="text-2xl font-bold text-[#457B9D]">{value}</span>;
    }

    return <p className="text-slate-700 whitespace-pre-wrap">{value}</p>;
  };

  if (!viewer || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]">
        <Loader2 className="h-8 w-8 animate-spin text-[#457B9D]" />
      </div>
    );
  }

  if (!submission || !module || !participant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F8F8]">
        <p className="text-slate-600">Submission not found</p>
      </div>
    );
  }

  const leadershipAnswers = submission.leadershipGrowth as Record<string, any> | null;
  const advocacyAnswers = submission.advocacyProject as Record<string, any> | null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F8F8] to-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          <Link href={getBackPath()}>
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <p className="font-bold text-slate-900">Week {weekNumber} Submission</p>
            <p className="text-sm text-slate-500">{module.tagline}</p>
          </div>
        </div>
      </header>

      <motion.main 
        className="max-w-4xl mx-auto px-4 sm:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-[#E6A697]">
                <AvatarImage src={participant.profilePhoto || undefined} />
                <AvatarFallback className="bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] text-white text-xl font-bold">
                  {participant.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold text-slate-900">{participant.name}</h2>
                <p className="text-sm text-slate-500">{participant.email}</p>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                  <Calendar className="h-3 w-3" />
                  Submitted {new Date(submission.submittedAt!).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-[#A8DADC] via-[#c5e8e9] to-[#E6A697]/30 rounded-2xl overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-slate-800">{module.title}</h1>
              <p className="text-slate-700 leading-relaxed">{module.intention}</p>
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
                {module.leadershipGrowthQuestions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, leadershipAnswers, q.type)}
                    </div>
                  </div>
                ))}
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
                {module.advocacyProjectQuestions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, advocacyAnswers, q.type)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.section>
        )}

        {module.preProgrammeSurvey && module.preProgrammeSurvey.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-violet-100 rounded-lg">
                    <ClipboardList className="h-5 w-5 text-violet-600" />
                  </div>
                  Pre-Programme Survey
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.preProgrammeSurvey.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, leadershipAnswers, q.type)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.section>
        )}

        {module.midProgrammeReview && module.midProgrammeReview.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-amber-600" />
                  </div>
                  Mid-Programme Review
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.midProgrammeReview.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, leadershipAnswers, q.type)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.section>
        )}

        {module.evaluationCriteria && module.evaluationCriteria.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <CheckSquare className="h-5 w-5 text-teal-600" />
                  </div>
                  Evaluation Criteria
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.evaluationCriteria.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, leadershipAnswers, q.type)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.section>
        )}

        {module.postProgrammeSurvey && module.postProgrammeSurvey.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <Award className="h-5 w-5 text-emerald-600" />
                  </div>
                  Post-Programme Survey
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.postProgrammeSurvey.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, leadershipAnswers, q.type)}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.section>
        )}

        {module.sessionReflection && module.sessionReflection.length > 0 && (
          <motion.section variants={itemVariants} className="mb-8">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-sky-50 to-blue-50 border-b border-slate-100">
                <CardTitle className="flex items-center gap-3 text-slate-900">
                  <div className="p-2 bg-sky-100 rounded-lg">
                    <Sparkles className="h-5 w-5 text-sky-600" />
                  </div>
                  Session Reflection
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {module.sessionReflection.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="font-medium text-slate-700">{q.question}</p>
                    <div className="bg-slate-50 rounded-lg p-4">
                      {renderAnswer(q.id, leadershipAnswers, q.type)}
                    </div>
                  </div>
                ))}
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
                Journal Entry
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-slate-600 font-medium italic">"{module.journalPrompt}"</p>
              <div className="bg-slate-50 rounded-lg p-4">
                {submission.journalEntry ? (
                  <p className="text-slate-700 whitespace-pre-wrap">{submission.journalEntry}</p>
                ) : (
                  <span className="text-slate-400 italic">No journal entry</span>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </motion.main>
    </div>
  );
}
