import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertUserSchema } from "@shared/routes";
import { useCreateUser } from "@/hooks/use-users";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Lock, User, Loader2, Sparkles } from "lucide-react";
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
    createUser.mutate({
      email: data.email,
      role: activeTab === "facilitator" ? "facilitator" : "participant",
    });
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-secondary/10 to-accent/5">
        {/* Animated gradient orbs */}
        <motion.div 
          className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-60"
          style={{ background: 'linear-gradient(135deg, #457B9D 0%, #A8DADC 100%)' }}
          animate={{
            x: ['-10%', '5%', '-10%'],
            y: ['-10%', '10%', '-10%'],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute right-0 bottom-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-50"
          style={{ background: 'linear-gradient(135deg, #E6A697 0%, #A8DADC 100%)' }}
          animate={{
            x: ['10%', '-5%', '10%'],
            y: ['10%', '-10%', '10%'],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[80px] opacity-40"
          style={{ background: 'linear-gradient(135deg, #A8DADC 0%, #457B9D 100%)' }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div 
          className="absolute right-1/4 top-1/4 w-[300px] h-[300px] rounded-full blur-[60px] opacity-30"
          style={{ background: 'linear-gradient(135deg, #E6A697 0%, #457B9D 100%)' }}
          animate={{
            x: ['0%', '-20%', '0%'],
            y: ['0%', '20%', '0%'],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(69, 123, 157, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(69, 123, 157, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="w-full max-w-md px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg mb-4">
            <div className="p-3 bg-gradient-to-br from-primary to-primary/80 rounded-xl text-white shadow-lg shadow-primary/25">
              <Sparkles className="h-6 w-6" />
            </div>
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-600 mt-2">Access your WLC portal dashboard</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Tabs defaultValue="participant" onValueChange={(val) => setActiveTab(val as any)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/80 backdrop-blur-sm p-1.5 rounded-xl shadow-lg border border-white/50">
              <TabsTrigger 
                value="participant" 
                className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary/90 data-[state=active]:text-white data-[state=active]:shadow-md transition-all font-semibold"
                data-testid="tab-participant-login"
              >
                Participant
              </TabsTrigger>
              <TabsTrigger 
                value="facilitator" 
                className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary/90 data-[state=active]:text-white data-[state=active]:shadow-md transition-all font-semibold"
                data-testid="tab-facilitator-login"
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
                <Card className="border-0 shadow-2xl shadow-primary/10 bg-white/90 backdrop-blur-xl rounded-2xl overflow-hidden">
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
                        className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-lg shadow-xl shadow-primary/25 transition-all mt-2 font-semibold"
                        disabled={createUser.isPending}
                        data-testid="button-sign-in"
                      >
                        {createUser.isPending ? (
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
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-8 text-sm text-slate-600"
        >
          Don't have an account?{" "}
          <a href="/join" className="text-primary font-bold hover:underline">Apply to Join</a>
        </motion.p>
      </div>
    </div>
  );
}
