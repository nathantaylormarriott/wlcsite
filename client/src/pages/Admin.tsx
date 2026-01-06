import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { 
  Users, UserPlus, Trash2, KeyRound, Loader2, 
  Search, X, Check, AlertCircle, Eye, ChevronRight, ArrowLeft, BookOpen, FileText, Download
} from "lucide-react";
import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { User, ModuleSubmission, ModuleContent, FacilitatorModuleCompletion, FacilitatorModuleContent } from "@shared/schema";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Admin() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [viewingParticipant, setViewingParticipant] = useState<User | null>(null);
  const [viewingFacilitator, setViewingFacilitator] = useState<User | null>(null);
  const [newPassword, setNewPassword] = useState("");

  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState<"participant" | "facilitator">("participant");
  
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedWeeks, setSelectedWeeks] = useState<number[]>([]);
  const [reportParticipant, setReportParticipant] = useState<User | null>(null);

  const { data: users = [], isLoading } = useQuery<User[]>({
    queryKey: ["/api/users"],
  });

  const { data: modules = [] } = useQuery<ModuleContent[]>({
    queryKey: ["/api/modules"],
  });

  const { data: participantSubmissions = [] } = useQuery<ModuleSubmission[]>({
    queryKey: ["/api/users", viewingParticipant?.id, "submissions"],
    enabled: !!viewingParticipant?.id,
  });

  const { data: facilitatorModules = [] } = useQuery<FacilitatorModuleContent[]>({
    queryKey: ["/api/facilitator-modules"],
  });

  const { data: facilitatorCompletions = [] } = useQuery<FacilitatorModuleCompletion[]>({
    queryKey: ["/api/facilitators", viewingFacilitator?.id, "completions"],
    enabled: !!viewingFacilitator?.id,
  });

  const { data: reportSubmissions = [] } = useQuery<ModuleSubmission[]>({
    queryKey: ["/api/users", reportParticipant?.id, "submissions"],
    enabled: !!reportParticipant?.id,
  });

  const toggleWeekSelection = (weekNumber: number) => {
    setSelectedWeeks(prev => 
      prev.includes(weekNumber) 
        ? prev.filter(w => w !== weekNumber)
        : [...prev, weekNumber].sort((a, b) => a - b)
    );
  };

  const selectAllWeeks = () => {
    if (selectedWeeks.length === 25) {
      setSelectedWeeks([]);
    } else {
      setSelectedWeeks(Array.from({ length: 25 }, (_, i) => i + 1));
    }
  };

  const generatePDFReport = () => {
    if (!reportParticipant || selectedWeeks.length === 0) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPosition = 20;

    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Women Leading Change", pageWidth / 2, yPosition, { align: "center" });
    yPosition += 10;
    
    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text("Module Submission Report", pageWidth / 2, yPosition, { align: "center" });
    yPosition += 15;

    doc.setFontSize(12);
    doc.text(`Participant: ${reportParticipant.name}`, 20, yPosition);
    yPosition += 7;
    doc.text(`Email: ${reportParticipant.email}`, 20, yPosition);
    yPosition += 7;
    doc.text(`Report Generated: ${new Date().toLocaleDateString("en-GB")}`, 20, yPosition);
    yPosition += 7;
    doc.text(`Weeks Included: ${selectedWeeks.join(", ")}`, 20, yPosition);
    yPosition += 15;

    doc.setDrawColor(69, 123, 157);
    doc.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 10;

    selectedWeeks.forEach((weekNumber) => {
      const submission = reportSubmissions.find(s => s.weekNumber === weekNumber);
      const module = modules.find(m => m.weekNumber === weekNumber);

      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }

      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(69, 123, 157);
      doc.text(`Week ${weekNumber}: ${module?.title || "Module"}`, 20, yPosition);
      yPosition += 10;

      doc.setFont("helvetica", "normal");
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);

      if (submission) {
        if (submission.journalEntry) {
          doc.setFont("helvetica", "bold");
          doc.text("Journal Entry:", 20, yPosition);
          yPosition += 6;
          doc.setFont("helvetica", "normal");
          const journalLines = doc.splitTextToSize(submission.journalEntry, pageWidth - 40);
          journalLines.forEach((line: string) => {
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            doc.text(line, 20, yPosition);
            yPosition += 5;
          });
          yPosition += 5;
        }

        if (submission.leadershipGrowth && typeof submission.leadershipGrowth === "object") {
          doc.setFont("helvetica", "bold");
          doc.text("Leadership Growth Responses:", 20, yPosition);
          yPosition += 6;
          doc.setFont("helvetica", "normal");
          const growthData = submission.leadershipGrowth as Record<string, string>;
          Object.entries(growthData).forEach(([key, value]) => {
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            const lines = doc.splitTextToSize(`${key}: ${value}`, pageWidth - 40);
            lines.forEach((line: string) => {
              doc.text(line, 20, yPosition);
              yPosition += 5;
            });
          });
          yPosition += 5;
        }

        if (submission.advocacyProject && typeof submission.advocacyProject === "object") {
          doc.setFont("helvetica", "bold");
          doc.text("Advocacy Project Responses:", 20, yPosition);
          yPosition += 6;
          doc.setFont("helvetica", "normal");
          const projectData = submission.advocacyProject as Record<string, string>;
          Object.entries(projectData).forEach(([key, value]) => {
            if (yPosition > 270) {
              doc.addPage();
              yPosition = 20;
            }
            const lines = doc.splitTextToSize(`${key}: ${value}`, pageWidth - 40);
            lines.forEach((line: string) => {
              doc.text(line, 20, yPosition);
              yPosition += 5;
            });
          });
          yPosition += 5;
        }
      } else {
        doc.setTextColor(128, 128, 128);
        doc.text("No submission for this week.", 20, yPosition);
        doc.setTextColor(0, 0, 0);
        yPosition += 10;
      }

      yPosition += 10;
    });

    doc.save(`${reportParticipant.name.replace(/\s+/g, "_")}_Report_Weeks_${selectedWeeks.join("-")}.pdf`);
    
    toast({
      title: "Report Downloaded",
      description: `PDF report for ${reportParticipant.name} has been generated.`,
    });

    setShowReportModal(false);
    setSelectedWeeks([]);
    setReportParticipant(null);
  };

  const createUserMutation = useMutation({
    mutationFn: async (data: { name: string; email: string; password: string; role: string }) => {
      const res = await apiRequest("POST", "/api/users", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setShowCreateModal(false);
      setNewUserName("");
      setNewUserEmail("");
      setNewUserPassword("");
      setNewUserRole("participant");
      toast({
        title: "Account Created",
        description: "The new account has been created successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId: number) => {
      const res = await apiRequest("DELETE", `/api/users/${userId}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setShowDeleteModal(false);
      setSelectedUser(null);
      toast({
        title: "Account Deleted",
        description: "The account has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete account",
        variant: "destructive",
      });
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (data: { userId: number; newPassword: string }) => {
      const res = await apiRequest("POST", "/api/users/reset-password", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setShowResetModal(false);
      setSelectedUser(null);
      setNewPassword("");
      toast({
        title: "Password Reset",
        description: "The password has been reset successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to reset password",
        variant: "destructive",
      });
    },
  });

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const participantCount = users.filter((u) => u.role === "participant").length;
  const facilitatorCount = users.filter((u) => u.role === "facilitator").length;

  if (viewingFacilitator) {
    return (
      <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-secondary/10">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="py-8 sm:py-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={itemVariants} className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setViewingFacilitator(null)}
                className="mb-4"
                data-testid="button-back-to-admin"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to User Accounts
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-8">
              <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-gradient-to-br from-[#A8DADC] via-[#c5e8e9] to-[#E6A697]/30">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-16 w-16 border-3 border-white shadow-lg">
                      <AvatarImage src={viewingFacilitator.profilePhoto || undefined} />
                      <AvatarFallback className="bg-gradient-to-br from-[#457B9D] to-[#3d6d8c] text-white text-xl font-bold">
                        {viewingFacilitator.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-800">{viewingFacilitator.name}</h2>
                      <p className="text-slate-600">{viewingFacilitator.email}</p>
                      <p className="text-sm text-slate-500 capitalize mt-1">{viewingFacilitator.role}</p>
                    </div>
                  </div>
                  <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Module Completion Progress</span>
                      <span className="text-sm font-bold text-[#457B9D]">
                        {facilitatorCompletions.length} / 25 modules
                      </span>
                    </div>
                    <Progress 
                      value={(facilitatorCompletions.length / 25) * 100} 
                      className="h-3" 
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-100 bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#457B9D]" />
                    Facilitator Module Completion
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-h-[500px] overflow-y-auto">
                  <div className="divide-y divide-slate-100">
                    {facilitatorModules.map((module) => {
                      const completion = facilitatorCompletions.find(c => c.weekNumber === module.weekNumber);
                      return (
                        <div
                          key={module.weekNumber}
                          className={`p-4 flex items-center justify-between ${
                            completion ? "bg-green-50/50" : ""
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                              completion 
                                ? "bg-green-100 text-green-600" 
                                : "bg-slate-100 text-slate-400"
                            }`}>
                              {module.weekNumber}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">Week {module.weekNumber}: {module.title}</p>
                              <p className="text-xs text-slate-500">{module.month}</p>
                            </div>
                          </div>
                          {completion ? (
                            <span className="text-xs text-green-600 font-medium">Completed</span>
                          ) : (
                            <span className="text-xs text-slate-400">Not completed</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.section>
      </div>
    );
  }

  if (viewingParticipant) {
    return (
      <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-secondary/10">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="py-8 sm:py-12"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={itemVariants} className="mb-6">
              <Button
                variant="ghost"
                onClick={() => setViewingParticipant(null)}
                className="mb-4"
                data-testid="button-back-to-admin"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to User Accounts
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="mb-8">
              <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-gradient-to-br from-[#A8DADC] via-[#c5e8e9] to-[#E6A697]/30">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-16 w-16 border-3 border-white shadow-lg">
                      <AvatarImage src={viewingParticipant.profilePhoto || undefined} />
                      <AvatarFallback className="bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] text-white text-xl font-bold">
                        {viewingParticipant.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-800">{viewingParticipant.name}</h2>
                      <p className="text-slate-600">{viewingParticipant.email}</p>
                      <p className="text-sm text-slate-500 capitalize mt-1">{viewingParticipant.role}</p>
                    </div>
                  </div>
                  <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Programme Progress</span>
                      <span className="text-sm font-bold text-[#457B9D]">
                        {participantSubmissions.length} / 25 weeks
                      </span>
                    </div>
                    <Progress 
                      value={(participantSubmissions.length / 25) * 100} 
                      className="h-3" 
                    />
                  </div>
                  <div className="mt-4">
                    <Button
                      onClick={() => {
                        setReportParticipant(viewingParticipant);
                        setShowReportModal(true);
                      }}
                      className="w-full bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white border border-white"
                      data-testid="button-download-report"
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Download PDF Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-100 bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-[#457B9D]" />
                    Weekly Submissions
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-h-[500px] overflow-y-auto">
                  <div className="divide-y divide-slate-100">
                    {modules.slice(0, 25).map((module) => {
                      const submission = participantSubmissions.find(s => s.weekNumber === module.weekNumber);
                      return (
                        <div
                          key={module.weekNumber}
                          className={`p-4 flex items-center justify-between ${
                            submission ? "bg-green-50/50" : ""
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                              submission 
                                ? "bg-green-100 text-green-600" 
                                : "bg-slate-100 text-slate-400"
                            }`}>
                              {module.weekNumber}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">Week {module.weekNumber}</p>
                              <p className="text-xs text-slate-500">{module.tagline}</p>
                            </div>
                          </div>
                          {submission ? (
                            <Link href={`/admin/submission/${viewingParticipant.id}/${module.weekNumber}`}>
                              <Button size="sm" variant="outline" className="text-[#457B9D]" data-testid={`button-view-submission-${module.weekNumber}`}>
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                            </Link>
                          ) : (
                            <span className="text-xs text-slate-400">Not submitted</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.section>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-secondary/10">
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="py-8 sm:py-12 md:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-8 sm:mb-12">
            <span className="inline-block py-2 px-5 rounded-full bg-[#457B9D] text-white text-xs sm:text-sm font-bold mb-4 tracking-wider">
              ADMIN DASHBOARD
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
              Account Management
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Create, manage, and monitor participant and facilitator accounts
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#457B9D]/10 rounded-xl">
                    <Users className="h-6 w-6 text-[#457B9D]" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-slate-900">{users.length}</p>
                    <p className="text-sm text-slate-500">Total Accounts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#E6A697]/20 rounded-xl">
                    <Users className="h-6 w-6 text-[#E6A697]" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-slate-900">{participantCount}</p>
                    <p className="text-sm text-slate-500">Participants</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#A8DADC]/30 rounded-xl">
                    <Users className="h-6 w-6 text-[#457B9D]" />
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-slate-900">{facilitatorCount}</p>
                    <p className="text-sm text-slate-500">Facilitators</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-xl bg-white rounded-2xl overflow-hidden">
              <CardHeader className="border-b border-slate-100 bg-slate-50/50 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                  <CardTitle className="text-xl font-bold text-slate-900">User Accounts</CardTitle>
                  <Button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white rounded-full"
                    data-testid="button-create-account"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Create Account
                  </Button>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search by name or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-10 bg-white border-slate-200 rounded-lg"
                      data-testid="input-search"
                    />
                  </div>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-full sm:w-40 h-10 bg-white border-slate-200 rounded-lg" data-testid="select-role-filter">
                      <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="participant">Participants</SelectItem>
                      <SelectItem value="facilitator">Facilitators</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-[#457B9D]" />
                  </div>
                ) : filteredUsers.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                    <Users className="h-12 w-12 mb-4 text-slate-300" />
                    <p className="text-lg font-medium">No accounts found</p>
                    <p className="text-sm">Create a new account to get started</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {filteredUsers.map((user) => (
                      <motion.div
                        key={user.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:px-6 hover:bg-slate-50/50 transition-colors"
                        data-testid={`user-row-${user.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                            user.role === "facilitator" ? "bg-[#457B9D]" : "bg-[#E6A697]"
                          }`}>
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{user.name}</p>
                            <p className="text-xs text-slate-500">{user.email}</p>
                            <p className="text-xs text-slate-400 capitalize">{user.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-auto sm:ml-0">
                          {user.role === "participant" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setViewingParticipant(user)}
                              className="text-[#457B9D] border-[#457B9D]/30 hover:bg-[#457B9D]/5"
                              data-testid={`button-view-profile-${user.id}`}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          )}
                          {user.role === "facilitator" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setViewingFacilitator(user)}
                              className="text-[#457B9D] border-[#457B9D]/30 hover:bg-[#457B9D]/5"
                              data-testid={`button-view-facilitator-${user.id}`}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowResetModal(true);
                            }}
                            className="text-[#457B9D] border-[#457B9D]/30 hover:bg-[#457B9D]/5"
                            data-testid={`button-reset-${user.id}`}
                          >
                            <KeyRound className="h-4 w-4 mr-1" />
                            Reset
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowDeleteModal(true);
                            }}
                            className="text-red-500 border-red-200 hover:bg-red-50"
                            data-testid={`button-delete-${user.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Account</DialogTitle>
            <DialogDescription>
              Add a new participant or facilitator account
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="new-name">Full Name</Label>
              <Input
                id="new-name"
                type="text"
                placeholder="Jane Smith"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                data-testid="input-new-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-email">Email</Label>
              <Input
                id="new-email"
                type="email"
                placeholder="user@example.com"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                data-testid="input-new-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Password</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="Enter password"
                value={newUserPassword}
                onChange={(e) => setNewUserPassword(e.target.value)}
                data-testid="input-new-password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-role">Role</Label>
              <Select value={newUserRole} onValueChange={(v) => setNewUserRole(v as "participant" | "facilitator")}>
                <SelectTrigger data-testid="select-new-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="participant">Participant</SelectItem>
                  <SelectItem value="facilitator">Facilitator</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => createUserMutation.mutate({
                name: newUserName,
                email: newUserEmail,
                password: newUserPassword,
                role: newUserRole,
              })}
              disabled={createUserMutation.isPending || !newUserName || !newUserEmail || !newUserPassword}
              className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white border border-white"
              data-testid="button-confirm-create"
            >
              {createUserMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Check className="h-4 w-4 mr-2" />
              )}
              Create Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              Set a new password for {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reset-password">New Password</Label>
              <Input
                id="reset-password"
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                data-testid="input-reset-password"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowResetModal(false);
              setNewPassword("");
            }}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (selectedUser) {
                  resetPasswordMutation.mutate({
                    userId: selectedUser.id,
                    newPassword: newPassword,
                  });
                }
              }}
              disabled={resetPasswordMutation.isPending || !newPassword || newPassword.length < 6}
              className="bg-[#457B9D] hover:bg-[#3a6a89] text-white"
              data-testid="button-confirm-reset"
            >
              {resetPasswordMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <KeyRound className="h-4 w-4 mr-2" />
              )}
              Reset Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="h-5 w-5" />
              Delete Account
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the account for {selectedUser?.name} ({selectedUser?.email})? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (selectedUser) {
                  deleteUserMutation.mutate(selectedUser.id);
                }
              }}
              disabled={deleteUserMutation.isPending}
              variant="destructive"
              data-testid="button-confirm-delete"
            >
              {deleteUserMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              Delete Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showReportModal} onOpenChange={(open) => {
        setShowReportModal(open);
        if (!open) {
          setSelectedWeeks([]);
          setReportParticipant(null);
        }
      }}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[#457B9D]" />
              Download PDF Report
            </DialogTitle>
            <DialogDescription>
              Select the weeks to include in the report for {reportParticipant?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-700">
                {selectedWeeks.length} week{selectedWeeks.length !== 1 ? "s" : ""} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={selectAllWeeks}
                data-testid="button-select-all-weeks"
              >
                {selectedWeeks.length === 25 ? "Deselect All" : "Select All"}
              </Button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 25 }, (_, i) => i + 1).map((weekNumber) => {
                const hasSubmission = reportSubmissions.some(s => s.weekNumber === weekNumber);
                const isSelected = selectedWeeks.includes(weekNumber);
                return (
                  <button
                    key={weekNumber}
                    onClick={() => toggleWeekSelection(weekNumber)}
                    className={`
                      p-2 rounded-lg text-sm font-medium transition-all
                      ${isSelected 
                        ? "bg-[#457B9D] text-white" 
                        : hasSubmission
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                      }
                    `}
                    data-testid={`button-week-${weekNumber}`}
                  >
                    {weekNumber}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-green-100"></div>
                <span>Has submission</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-slate-100"></div>
                <span>No submission</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-[#457B9D]"></div>
                <span>Selected</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowReportModal(false);
              setSelectedWeeks([]);
              setReportParticipant(null);
            }}>
              Cancel
            </Button>
            <Button
              onClick={generatePDFReport}
              disabled={selectedWeeks.length === 0}
              className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white border border-white"
              data-testid="button-generate-report"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
