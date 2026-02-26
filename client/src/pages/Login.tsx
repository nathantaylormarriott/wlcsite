import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/components/SEO";
import { ArrowRight, Lock, User, Loader2, Users, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import loginBg from "@assets/FLORA-Image_Upscaling-e60ce984_1766284146925.webp";

const loginSchema = z.object({
  email: z.string().min(1, { message: "Please enter your email" }).refine(
    (val) => val === "demo" || z.string().email().safeParse(val).success,
    { message: "Please enter a valid email address" }
  ),
  password: z.string().min(1, { message: "Please enter your password" }),
});

const alumniSchema = z.object({
  password: z.string().min(1, { message: "Please enter the access password" }),
});

const adminSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(1, { message: "Please enter your password" }),
});

type LoginData = z.infer<typeof loginSchema>;
type AlumniData = z.infer<typeof alumniSchema>;
type AdminData = z.infer<typeof adminSchema>;

const ALUMNI_PASSWORD = "SHBevington2026";

export default function Login() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"participant" | "facilitator" | "alumni" | "admin">("participant");
  const [alumniError, setAlumniError] = useState<string | null>(null);
  const [alumniLoading, setAlumniLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminLoading, setAdminLoading] = useState(false);

  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const alumniForm = useForm<AlumniData>({
    resolver: zodResolver(alumniSchema),
  });

  const adminForm = useForm<AdminData>({
    resolver: zodResolver(adminSchema),
  });

  const onSubmit = async (data: LoginData) => {
    setLoginError(null);
    setLoginLoading(true);
    
    try {
      const res = await apiRequest("POST", "/api/auth/login", { ...data, role: activeTab });
      const response = await res.json();
      
      if (response.success) {
        localStorage.setItem("user", JSON.stringify(response.user));
        if (response.user.role === "participant") {
          setLocation("/participant");
        } else if (response.user.role === "facilitator") {
          setLocation("/facilitator");
        } else {
          setLocation("/");
        }
      }
    } catch (error: any) {
      setLoginError(error.message || "Invalid email or password");
    } finally {
      setLoginLoading(false);
    }
  };

  const onAlumniSubmit = (data: AlumniData) => {
    setAlumniError(null);
    setAlumniLoading(true);
    
    setTimeout(() => {
      if (data.password === ALUMNI_PASSWORD) {
        setLocation("/alumni");
      } else {
        setAlumniError("Incorrect password. Please try again.");
      }
      setAlumniLoading(false);
    }, 500);
  };

  const onAdminSubmit = async (data: AdminData) => {
    setAdminError(null);
    setAdminLoading(true);
    
    try {
      const res = await apiRequest("POST", "/api/auth/admin-login", data);
      const response = await res.json();
      
      if (response.success) {
        localStorage.setItem("user", JSON.stringify(response.user));
        setLocation("/admin");
      }
    } catch (error: any) {
      setAdminError(error.message || "Invalid admin credentials");
    } finally {
      setAdminLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
      <SEO
        title="Portal Login"
        description="Log in to the Women Leading Change portal. Access your participant dashboard, facilitator resources, and programme materials."
        path="/login"
      />
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${loginBg})`, opacity: 0.35 }}
      />
      <div className="absolute inset-0 bg-white/50 z-0"></div>

      <div className="w-full max-w-md px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-display font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-600 mt-2 font-medium">Access your WLC portal dashboard</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Tab Switcher */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-8 bg-white/80 backdrop-blur-sm p-1.5 sm:p-2 rounded-xl shadow-lg border border-white/50">
            <button
              onClick={() => setActiveTab("participant")}
              className={`py-2 sm:py-3 px-1 sm:px-2 rounded-lg font-semibold text-[10px] sm:text-sm transition-all text-center ${
                activeTab === "participant"
                  ? "bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white shadow-md border border-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              data-testid="tab-participant-login"
            >
              Participant
            </button>
            <button
              onClick={() => setActiveTab("facilitator")}
              className={`py-2 sm:py-3 px-1 sm:px-2 rounded-lg font-semibold text-[10px] sm:text-sm transition-all text-center ${
                activeTab === "facilitator"
                  ? "bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white shadow-md border border-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              data-testid="tab-facilitator-login"
            >
              Facilitator
            </button>
            <button
              onClick={() => setActiveTab("alumni")}
              className={`py-2 sm:py-3 px-1 sm:px-2 rounded-lg font-semibold text-[10px] sm:text-sm transition-all text-center ${
                activeTab === "alumni"
                  ? "bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white shadow-md border border-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              data-testid="tab-alumni-login"
            >
              Alumni
            </button>
            <button
              onClick={() => setActiveTab("admin")}
              className={`py-2 sm:py-3 px-1 sm:px-2 rounded-lg font-semibold text-[10px] sm:text-sm transition-all text-center ${
                activeTab === "admin"
                  ? "bg-gradient-to-r from-[#457B9D] to-[#5a8fad] text-white shadow-md border border-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              data-testid="tab-admin-login"
            >
              Admin
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "admin" ? (
                <Card className="border-0 shadow-2xl shadow-primary/10 bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#457B9D] to-[#5a8fad]"></div>
                  <CardHeader className="space-y-1 pt-8">
                    <div className="flex justify-center mb-2">
                      <div className="p-3 bg-gradient-to-br from-[#457B9D] to-[#5a8fad] rounded-full">
                        <Shield className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-center">
                      Admin Login
                    </CardTitle>
                    <CardDescription className="text-center">
                      Enter your admin credentials to access the dashboard
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-8">
                    <form onSubmit={adminForm.handleSubmit(onAdminSubmit)} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="admin-email" className="text-slate-700 font-medium">Email</Label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 p-1 bg-slate-100 rounded">
                            <User className="h-4 w-4 text-slate-500" />
                          </div>
                          <Input 
                            id="admin-email" 
                            type="email"
                            placeholder="admin@example.com" 
                            className="pl-12 h-12 bg-slate-50/80 border-slate-200 focus:border-[#457B9D] focus:ring-[#457B9D]/20 rounded-xl"
                            data-testid="input-admin-email"
                            {...adminForm.register("email")}
                          />
                        </div>
                        {adminForm.formState.errors.email && (
                          <span className="text-xs text-red-500">{adminForm.formState.errors.email.message}</span>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-password" className="text-slate-700 font-medium">Password</Label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 p-1 bg-slate-100 rounded">
                            <Lock className="h-4 w-4 text-slate-500" />
                          </div>
                          <Input 
                            id="admin-password" 
                            type="password" 
                            placeholder="Enter admin password" 
                            className="pl-12 h-12 bg-slate-50/80 border-slate-200 focus:border-[#457B9D] focus:ring-[#457B9D]/20 rounded-xl"
                            data-testid="input-admin-password"
                            {...adminForm.register("password")}
                          />
                        </div>
                        {adminForm.formState.errors.password && (
                          <span className="text-xs text-red-500">{adminForm.formState.errors.password.message}</span>
                        )}
                        {adminError && (
                          <span className="text-xs text-red-500">{adminError}</span>
                        )}
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-12 rounded-xl bg-gradient-to-r from-[#457B9D] to-[#5a8fad] hover:from-[#3a6a89] hover:to-[#4d7f9d] text-lg shadow-xl shadow-[#457B9D]/25 transition-all mt-2 font-semibold border border-white"
                        disabled={adminLoading}
                        data-testid="button-admin-login"
                      >
                        {adminLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            Access Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              ) : activeTab === "alumni" ? (
                <Card className="border-0 shadow-2xl shadow-primary/10 bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8]"></div>
                  <CardHeader className="space-y-1 pt-8">
                    <div className="flex justify-center mb-2">
                      <div className="p-3 bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] rounded-full">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-center">
                      Alumni Access
                    </CardTitle>
                    <CardDescription className="text-center">
                      Enter the alumni password to view the gallery
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-8">
                    <form onSubmit={alumniForm.handleSubmit(onAlumniSubmit)} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="alumni-password" className="text-slate-700 font-medium">Password</Label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 p-1 bg-slate-100 rounded">
                            <Lock className="h-4 w-4 text-slate-500" />
                          </div>
                          <Input 
                            id="alumni-password" 
                            type="password" 
                            placeholder="Enter alumni password" 
                            className="pl-12 h-12 bg-slate-50/80 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                            data-testid="input-alumni-password"
                            {...alumniForm.register("password")}
                          />
                        </div>
                        {alumniForm.formState.errors.password && (
                          <span className="text-xs text-red-500">{alumniForm.formState.errors.password.message}</span>
                        )}
                        {alumniError && (
                          <span className="text-xs text-red-500">{alumniError}</span>
                        )}
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-12 rounded-xl bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-lg shadow-xl shadow-[#d98bb8]/25 transition-all mt-2 font-semibold border border-white"
                        disabled={alumniLoading}
                        data-testid="button-alumni-access"
                      >
                        {alumniLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            Access Gallery <ArrowRight className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 shadow-2xl shadow-primary/10 bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${activeTab === "participant" ? "from-accent to-accent/70" : "from-primary to-secondary"}`}></div>
                  <CardHeader className="space-y-1 pt-8">
                    <CardTitle className="text-2xl font-bold text-center">
                      {activeTab === "participant" ? "Learner Login" : "Facilitator Access"}
                    </CardTitle>
                    <CardDescription className="text-center">
                      Enter your credentials to continue
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-8">
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 p-1 bg-slate-100 rounded">
                            <User className="h-4 w-4 text-slate-500" />
                          </div>
                          <Input 
                            id="email" 
                            placeholder="name@example.com" 
                            className="pl-12 h-12 bg-slate-50/80 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                            data-testid="input-email"
                            {...form.register("email")}
                          />
                        </div>
                        {form.formState.errors.email && (
                          <span className="text-xs text-red-500">{form.formState.errors.email.message}</span>
                        )}
                        {loginError && (
                          <span className="text-xs text-red-500">{loginError}</span>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
                        <div className="relative">
                          <div className="absolute left-3 top-3 p-1 bg-slate-100 rounded">
                            <Lock className="h-4 w-4 text-slate-500" />
                          </div>
                          <Input 
                            id="password" 
                            type="password" 
                            placeholder="Enter your password" 
                            className="pl-12 h-12 bg-slate-50/80 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                            data-testid="input-password"
                            {...form.register("password")}
                          />
                        </div>
                        {form.formState.errors.password && (
                          <span className="text-xs text-red-500">{form.formState.errors.password.message}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary" />
                          <span className="text-slate-600">Remember me</span>
                        </label>
                        <a href="#" className="text-primary hover:text-primary/80 font-medium">Forgot password?</a>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-12 rounded-xl bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-lg shadow-xl shadow-[#d98bb8]/25 transition-all mt-2 font-semibold border border-white"
                        disabled={loginLoading}
                        data-testid="button-sign-in"
                      >
                        {loginLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            Sign In <ArrowRight className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-8 text-sm text-slate-600 font-medium"
        >
          Don't have an account?{" "}
          <a href="/join" className="text-primary font-bold hover:underline">Apply to Join</a>
        </motion.p>
      </div>
    </div>
  );
}
