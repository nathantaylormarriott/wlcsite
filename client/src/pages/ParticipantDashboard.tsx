import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  User, 
  BookOpen, 
  Lock, 
  CheckCircle2, 
  LogOut,
  Camera,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User as UserType, ModuleSubmission, ModuleContent } from "@shared/schema";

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

export default function ParticipantDashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.role === "participant") {
        setUser(parsed);
      } else {
        setLocation("/login");
      }
    } else {
      setLocation("/login");
    }
  }, [setLocation]);

  const { data: submissions = [] } = useQuery<ModuleSubmission[]>({
    queryKey: ["/api/users", user?.id, "submissions"],
    enabled: !!user?.id,
  });

  const { data: modules = [] } = useQuery<ModuleContent[]>({
    queryKey: ["/api/modules"],
  });

  const completedWeeks = submissions.map(s => s.weekNumber);
  const progressPercentage = (completedWeeks.length / 25) * 100;

  const isModuleUnlocked = (weekNumber: number): boolean => {
    if (weekNumber === 1) return true;
    return completedWeeks.includes(weekNumber - 1);
  };

  const isModuleCompleted = (weekNumber: number): boolean => {
    return completedWeeks.includes(weekNumber);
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-[#E6A697]">
              <AvatarImage src={user.profilePhoto || undefined} />
              <AvatarFallback className="bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">Participant</p>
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
        className="max-w-6xl mx-auto px-4 sm:px-6 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.section variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-[#A8DADC] via-[#c5e8e9] to-[#E6A697]/30 rounded-2xl overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-slate-800">
                Welcome back, {user.name.split(' ')[0]}!
              </h1>
              <p className="text-slate-600 mb-6">
                Continue your leadership journey with Women Leading Change. You're making great progress!
              </p>
              
              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Programme Progress</span>
                  <span className="text-sm font-bold text-[#457B9D]">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
                <p className="text-xs text-slate-500 mt-2">
                  {completedWeeks.length} of 25 weeks completed
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section variants={itemVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Your Modules</h2>
            <span className="text-sm text-slate-500">25 weeks programme</span>
          </div>

          <div className="space-y-3">
            {modules.map((module) => {
              const unlocked = isModuleUnlocked(module.weekNumber);
              const completed = isModuleCompleted(module.weekNumber);
              
              return (
                <motion.div
                  key={module.weekNumber}
                  variants={itemVariants}
                >
                  {unlocked ? (
                    <Link href={`/participant/module/${module.weekNumber}`}>
                      <Card 
                        className={`border-0 shadow-md hover:shadow-lg transition-all cursor-pointer rounded-xl overflow-hidden ${
                          completed ? "bg-green-50 border-l-4 border-l-green-500" : "bg-white"
                        }`}
                        data-testid={`module-tile-${module.weekNumber}`}
                      >
                        <CardContent className="p-4 sm:p-5 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              completed 
                                ? "bg-green-100 text-green-600" 
                                : "bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] text-white"
                            }`}>
                              {completed ? (
                                <CheckCircle2 className="h-6 w-6" />
                              ) : (
                                <BookOpen className="h-6 w-6" />
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">Week {module.weekNumber}</p>
                              <p className="text-sm text-slate-600 line-clamp-1">{module.tagline}</p>
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-slate-400" />
                        </CardContent>
                      </Card>
                    </Link>
                  ) : (
                    <Card 
                      className="border-0 shadow-sm bg-slate-50 opacity-60 rounded-xl overflow-hidden"
                      data-testid={`module-tile-${module.weekNumber}-locked`}
                    >
                      <CardContent className="p-4 sm:p-5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-200 text-slate-400">
                            <Lock className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-500">Week {module.weekNumber}</p>
                            <p className="text-sm text-slate-400 line-clamp-1">{module.tagline}</p>
                          </div>
                        </div>
                        <Lock className="h-5 w-5 text-slate-300" />
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </motion.main>
    </div>
  );
}
