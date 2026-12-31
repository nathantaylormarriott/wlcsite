import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, lazy, Suspense } from "react";

const Home = lazy(() => import("@/pages/Home"));
const Mission = lazy(() => import("@/pages/Mission"));
const Login = lazy(() => import("@/pages/Login"));
const Join = lazy(() => import("@/pages/Join"));
const Alumni = lazy(() => import("@/pages/Alumni"));
const RegisterInterest = lazy(() => import("@/pages/RegisterInterest"));
const Admin = lazy(() => import("@/pages/Admin"));
const ParticipantDashboard = lazy(() => import("@/pages/ParticipantDashboard"));
const ParticipantModule = lazy(() => import("@/pages/ParticipantModule"));
const FacilitatorDashboard = lazy(() => import("@/pages/FacilitatorDashboard"));
const FacilitatorModule = lazy(() => import("@/pages/FacilitatorModule"));
const SubmissionView = lazy(() => import("@/pages/SubmissionView"));
const FacilitatorFeedbackForm = lazy(() => import("@/pages/FacilitatorFeedbackForm"));
const Campaigns = lazy(() => import("@/pages/Campaigns"));
const CampaignSEN = lazy(() => import("@/pages/CampaignSEN"));
const CampaignMumsConnect = lazy(() => import("@/pages/CampaignMumsConnect"));
const NotFound = lazy(() => import("@/pages/not-found"));

function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-8 h-8 border-4 border-[#457B9D] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col min-h-screen"
    >
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </motion.div>
  );
}

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <AnimatePresence mode="wait">
        <Switch>
          <Route path="/" component={() => <PageWrapper><Home /></PageWrapper>} />
          <Route path="/mission" component={() => <PageWrapper><Mission /></PageWrapper>} />
          <Route path="/join" component={() => <PageWrapper><Join /></PageWrapper>} />
          <Route path="/login" component={() => <PageWrapper><Login /></PageWrapper>} />
          <Route path="/alumni" component={() => <PageWrapper><Alumni /></PageWrapper>} />
          <Route path="/register-interest" component={() => <PageWrapper><RegisterInterest /></PageWrapper>} />
          <Route path="/campaigns" component={() => <PageWrapper><Campaigns /></PageWrapper>} />
          <Route path="/campaigns/sen-support" component={() => <PageWrapper><CampaignSEN /></PageWrapper>} />
          <Route path="/campaigns/mums-connect" component={() => <PageWrapper><CampaignMumsConnect /></PageWrapper>} />
          <Route path="/admin" component={() => <PageWrapper><Admin /></PageWrapper>} />
          <Route path="/participant" component={ParticipantDashboard} />
          <Route path="/participant/module/:weekNumber" component={ParticipantModule} />
          <Route path="/facilitator" component={FacilitatorDashboard} />
          <Route path="/facilitator/module/:weekNumber" component={FacilitatorModule} />
          <Route path="/facilitator/submission/:userId/:weekNumber" component={SubmissionView} />
          <Route path="/admin/submission/:userId/:weekNumber" component={SubmissionView} />
          <Route path="/facilitator-feedback" component={() => <PageWrapper><FacilitatorFeedbackForm /></PageWrapper>} />
          <Route component={NotFound} />
        </Switch>
      </AnimatePresence>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollToTop />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
