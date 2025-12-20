import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertUserSchema } from "@shared/routes";
import { useCreateUser } from "@/hooks/use-users";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Lock, User, Loader2 } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Schema for login form (using insertUserSchema structure for simplicity, though normally login is different)
const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginData = z.infer<typeof loginSchema>;

export default function Login() {
  const createUser = useCreateUser();
  const [activeTab, setActiveTab] = useState<"participant" | "facilitator">("participant");

  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginData) => {
    // For demo purposes, we'll register the user instead of logging in
    // Real app would have separate /login endpoint
    createUser.mutate({
      email: data.email,
      role: activeTab === "facilitator" ? "facilitator" : "participant",
    });
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md px-4 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-500 mt-2">Access your WLC portal dashboard</p>
        </div>

        <Tabs defaultValue="participant" onValueChange={(val) => setActiveTab(val as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
            <TabsTrigger 
              value="participant" 
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white transition-all"
            >
              Participant
            </TabsTrigger>
            <TabsTrigger 
              value="facilitator" 
              className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white transition-all"
            >
              Facilitator
            </TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-0 shadow-2xl shadow-primary/5 bg-white/80 backdrop-blur-md">
                <CardHeader className="space-y-1">
                  <CardTitle className="text-2xl font-bold text-center">
                    {activeTab === "participant" ? "Learner Login" : "Facilitator Access"}
                  </CardTitle>
                  <CardDescription className="text-center">
                    Enter your credentials to continue
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input 
                          id="email" 
                          placeholder="name@example.com" 
                          className="pl-10 h-11 bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary/20"
                          {...form.register("email")}
                        />
                      </div>
                      {form.formState.errors.email && (
                        <span className="text-xs text-red-500">{form.formState.errors.email.message}</span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input 
                          id="password" 
                          type="password" 
                          placeholder="••••••••" 
                          className="pl-10 h-11 bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary/20"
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
                      className="w-full h-11 rounded-lg bg-primary hover:bg-primary/90 text-lg shadow-lg shadow-primary/25 transition-all mt-4"
                      disabled={createUser.isPending}
                    >
                      {createUser.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Sign In <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </Tabs>

        <p className="text-center mt-8 text-sm text-slate-500">
          Don't have an account?{" "}
          <a href="/join" className="text-primary font-bold hover:underline">Apply to Join</a>
        </p>
      </div>
    </div>
  );
}
