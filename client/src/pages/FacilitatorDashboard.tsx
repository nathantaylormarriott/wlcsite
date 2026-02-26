import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  Users, 
  BookOpen, 
  LogOut,
  ChevronRight,
  Eye,
  Search,
  CheckCircle2,
  Camera,
  MessageCircle,
  Send,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User as UserType, ModuleSubmission, FacilitatorModuleCompletion, ParticipantFeedback } from "@shared/schema";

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

export default function FacilitatorDashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<UserType | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedParticipant, setSelectedParticipant] = useState<UserType | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackWeek, setFeedbackWeek] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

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

  const uploadPhotoMutation = useMutation({
    mutationFn: async (photoData: string) => {
      const res = await apiRequest("PATCH", `/api/users/${user?.id}/profile-photo`, { profilePhoto: photoData });
      return res.json();
    },
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      toast({
        title: "Photo Updated",
        description: "Your profile photo has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Upload Failed",
        description: "Failed to upload profile photo. Please try again.",
        variant: "destructive",
      });
    },
  });

  const submitFeedbackMutation = useMutation({
    mutationFn: async (data: { participantId: number; facilitatorId: number; weekNumber: number; feedback: string }) => {
      const res = await apiRequest("POST", "/api/feedback", data);
      return res.json();
    },
    onSuccess: () => {
      setFeedbackText("");
      setFeedbackWeek("");
      // Invalidate feedback cache to update the indicator
      if (selectedParticipant) {
        queryClient.invalidateQueries({ queryKey: ["/api/feedback", selectedParticipant.id] });
      }
      toast({
        title: "Feedback Submitted",
        description: "Your feedback has been sent to the participant.",
      });
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Failed to submit feedback. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please choose an image smaller than 2MB.",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      uploadPhotoMutation.mutate(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitFeedback = () => {
    if (!selectedParticipant || !user || !feedbackWeek || !feedbackText.trim()) {
      toast({
        title: "Missing Information",
        description: "Please select a week and enter your feedback.",
        variant: "destructive",
      });
      return;
    }

    submitFeedbackMutation.mutate({
      participantId: selectedParticipant.id,
      facilitatorId: user.id,
      weekNumber: parseInt(feedbackWeek, 10),
      feedback: feedbackText.trim(),
    });
  };

  const { data: participants = [] } = useQuery<UserType[]>({
    queryKey: ["/api/participants"],
  });

  const { data: modules = [] } = useQuery<{ weekNumber: number; title: string; tagline: string }[]>({
    queryKey: ["/api/modules/meta"],
  });

  const { data: facilitatorModules = [] } = useQuery<{ weekNumber: number; title: string; month: string }[]>({
    queryKey: ["/api/facilitator-modules/meta"],
  });

  const { data: facilitatorCompletions = [] } = useQuery<FacilitatorModuleCompletion[]>({
    queryKey: ["/api/facilitators", user?.id, "completions"],
    enabled: !!user?.id,
  });

  const { data: selectedSubmissions = [] } = useQuery<ModuleSubmission[]>({
    queryKey: ["/api/users", selectedParticipant?.id, "submissions"],
    enabled: !!selectedParticipant?.id,
  });

  // Fetch feedback given by this facilitator to the selected participant
  const { data: participantFeedback = [] } = useQuery<ParticipantFeedback[]>({
    queryKey: ["/api/feedback", selectedParticipant?.id],
    enabled: !!selectedParticipant?.id,
  });

  // Get weeks where this facilitator has given feedback
  const feedbackWeeks = participantFeedback
    .filter(fb => fb.facilitatorId === user?.id)
    .map(fb => fb.weekNumber);

  const filteredParticipants = participants.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getParticipantProgress = (participantId: number): number => {
    return 0;
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLocation("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F8F8] to-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-[#457B9D]">
              <AvatarImage src={user.profilePhoto || undefined} />
              <AvatarFallback className="bg-gradient-to-br from-[#457B9D] to-[#3d6d8c] text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">Facilitator</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleLogout}
            className="text-slate-600"
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Log Out
          </Button>
        </div>
      </header>

      <motion.main 
        className="max-w-7xl mx-auto px-4 sm:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-[#A8DADC] via-[#c5e8e9] to-[#E6A697]/30 rounded-2xl overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-slate-800">
                    Welcome back, {user.name.split(' ')[0]}!
                  </h1>
                  <p className="text-slate-600">
                    As a facilitator, you can view participant progress and provide weekly feedback.
                  </p>
                </div>
                <div className="relative">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    data-testid="input-profile-photo"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadPhotoMutation.isPending || user.id === -1}
                    className="bg-white/70 backdrop-blur-sm border-white text-slate-700 hover:bg-white/90"
                    data-testid="button-upload-photo"
                  >
                    {uploadPhotoMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Camera className="h-4 w-4 mr-2" />
                        {user.profilePhoto ? "Change Photo" : "Upload Photo"}
                      </>
                    )}
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-[#457B9D]">
                  <Users className="h-5 w-5" />
                  <span className="font-semibold">{participants.length} Participants</span>
                </div>
                <div className="flex items-center gap-2 text-[#457B9D]">
                  <BookOpen className="h-5 w-5" />
                  <span className="font-semibold">25 Weeks</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <Tabs defaultValue="participants" className="space-y-6">
          <TabsList className="bg-white border shadow-sm">
            <TabsTrigger value="participants" data-testid="tab-participants">
              <Users className="h-4 w-4 mr-2" />
              My Participants
            </TabsTrigger>
            <TabsTrigger value="modules" data-testid="tab-modules">
              <BookOpen className="h-4 w-4 mr-2" />
              My Modules
            </TabsTrigger>
          </TabsList>

          <TabsContent value="participants">
            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                  <CardHeader className="border-b border-slate-100 bg-slate-50/50">
                    <CardTitle className="text-lg">Participant List</CardTitle>
                    <div className="relative mt-2">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                        data-testid="input-search-participants"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 max-h-[500px] overflow-y-auto">
                    {filteredParticipants.length === 0 ? (
                      <div className="p-6 text-center text-slate-500">
                        No participants found
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {filteredParticipants.map((participant) => (
                          <button
                            key={participant.id}
                            onClick={() => setSelectedParticipant(participant)}
                            className={`w-full p-4 flex items-center gap-3 hover:bg-slate-50 transition-colors text-left ${
                              selectedParticipant?.id === participant.id ? "bg-[#457B9D]/5" : ""
                            }`}
                            data-testid={`participant-row-${participant.id}`}
                          >
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={participant.profilePhoto || undefined} />
                              <AvatarFallback className="bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] text-white">
                                {participant.name.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-slate-900 truncate">{participant.name}</p>
                              <p className="text-xs text-slate-500 truncate">{participant.email}</p>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          </button>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-2">
                {selectedParticipant ? (
                  <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                    <CardHeader className="border-b border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={selectedParticipant.profilePhoto || undefined} />
                          <AvatarFallback className="bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] text-white text-lg">
                            {selectedParticipant.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle>{selectedParticipant.name}</CardTitle>
                          <p className="text-sm text-slate-500">{selectedParticipant.email}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600">Progress</span>
                          <span className="text-sm font-bold text-[#457B9D]">
                            {selectedSubmissions.length} / 25 weeks
                          </span>
                        </div>
                        <Progress 
                          value={(selectedSubmissions.length / 25) * 100} 
                          className="h-2" 
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="mb-6 p-4 bg-gradient-to-br from-[#A8DADC]/20 to-[#E6A697]/10 rounded-xl border border-[#457B9D]/10">
                        <div className="flex items-center gap-2 mb-3">
                          <MessageCircle className="h-4 w-4 text-[#457B9D]" />
                          <h4 className="font-medium text-slate-900">Submit Weekly Feedback</h4>
                        </div>
                        <div className="space-y-3">
                          <Select value={feedbackWeek} onValueChange={setFeedbackWeek}>
                            <SelectTrigger className="bg-white" data-testid="select-feedback-week">
                              <SelectValue placeholder="Select week..." />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: 25 }, (_, i) => i + 1).map((week) => (
                                <SelectItem key={week} value={week.toString()}>
                                  Week {week}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Textarea
                            placeholder="Write your feedback for this participant..."
                            value={feedbackText}
                            onChange={(e) => setFeedbackText(e.target.value)}
                            className="bg-white resize-none"
                            rows={3}
                            data-testid="textarea-feedback"
                          />
                          <Button
                            onClick={handleSubmitFeedback}
                            disabled={submitFeedbackMutation.isPending || !feedbackWeek || !feedbackText.trim() || user?.id === -1}
                            className="w-full bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white rounded-full"
                            data-testid="button-submit-feedback"
                          >
                            {submitFeedbackMutation.isPending ? (
                              <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            ) : (
                              <Send className="h-4 w-4 mr-2" />
                            )}
                            Send Feedback
                          </Button>
                        </div>
                      </div>

                      <h4 className="font-medium text-slate-900 mb-3">Weekly Submissions</h4>
                      <div className="space-y-2 max-h-[300px] overflow-y-auto">
                        {modules.slice(0, 25).map((module) => {
                          const submission = selectedSubmissions.find(s => s.weekNumber === module.weekNumber);
                          const hasFeedback = feedbackWeeks.includes(module.weekNumber);
                          return (
                            <div
                              key={module.weekNumber}
                              className={`p-3 rounded-lg flex items-center justify-between ${
                                submission ? "bg-green-50" : "bg-slate-50"
                              }`}
                            >
                              <div>
                                <p className="font-medium text-slate-900">Week {module.weekNumber}</p>
                                <p className="text-xs text-slate-500">{module.tagline}</p>
                              </div>
                              {submission ? (
                                <div className="flex items-center gap-2">
                                  {hasFeedback && (
                                    <span className="flex items-center gap-1 text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                                      <MessageCircle className="h-3 w-3" />
                                      Feedback sent
                                    </span>
                                  )}
                                  <Link href={`/facilitator/submission/${selectedParticipant.id}/${module.weekNumber}`}>
                                    <Button size="sm" variant="outline" className="text-[#457B9D]">
                                      <Eye className="h-4 w-4 mr-1" />
                                      View
                                    </Button>
                                  </Link>
                                </div>
                              ) : (
                                <span className="text-xs text-slate-400">Not submitted</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="border-0 shadow-lg rounded-2xl overflow-hidden h-full flex items-center justify-center">
                    <CardContent className="p-12 text-center">
                      <Users className="h-16 w-16 text-slate-200 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-600 mb-2">Select a Participant</h3>
                      <p className="text-sm text-slate-400">
                        Choose a participant from the list to view their progress and submissions
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="modules">
            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between gap-4">
                  <div>
                    <CardTitle>Facilitator Session Guides</CardTitle>
                    <p className="text-sm text-slate-500">25-week facilitation curriculum</p>
                  </div>
                  <div className="text-sm text-slate-600">
                    <span className="font-semibold text-[#457B9D]">{facilitatorCompletions.length}</span> / 25 completed
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {facilitatorModules.map((module) => {
                      const isCompleted = facilitatorCompletions.some(c => c.weekNumber === module.weekNumber);
                      return (
                        <Link 
                          key={module.weekNumber}
                          href={`/facilitator/module/${module.weekNumber}`}
                        >
                          <div
                            className="p-4 flex items-center gap-4 hover:bg-slate-50/50 cursor-pointer transition-colors"
                            data-testid={`module-row-${module.weekNumber}`}
                          >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                              isCompleted 
                                ? "bg-green-500" 
                                : "bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8]"
                            }`}>
                              {isCompleted ? (
                                <CheckCircle2 className="h-6 w-6" />
                              ) : (
                                module.weekNumber
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-slate-900">Week {module.weekNumber}: {module.title}</p>
                              <p className="text-sm text-slate-500">{module.month} - {module.duration}</p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-slate-400" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.main>
    </div>
  );
}
