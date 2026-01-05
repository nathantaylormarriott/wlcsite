import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

// Pages
import Home from "@/pages/Home";
import Mission from "@/pages/Mission";
import Login from "@/pages/Login";
import Join from "@/pages/Join";
import Alumni from "@/pages/Alumni";
import Admin from "@/pages/Admin";
import ParticipantDashboard from "@/pages/ParticipantDashboard";
import ParticipantModule from "@/pages/ParticipantModule";
import FacilitatorDashboard from "@/pages/FacilitatorDashboard";
import FacilitatorModule from "@/pages/FacilitatorModule";
import SubmissionView from "@/pages/SubmissionView";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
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
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={() => <PageWrapper><Home /></PageWrapper>} />
        <Route path="/mission" component={() => <PageWrapper><Mission /></PageWrapper>} />
        <Route path="/join" component={() => <PageWrapper><Join /></PageWrapper>} />
        <Route path="/login" component={() => <PageWrapper><Login /></PageWrapper>} />
        <Route path="/alumni" component={() => <PageWrapper><Alumni /></PageWrapper>} />
        <Route path="/admin" component={() => <PageWrapper><Admin /></PageWrapper>} />
        <Route path="/participant" component={ParticipantDashboard} />
        <Route path="/participant/module/:weekNumber" component={ParticipantModule} />
        <Route path="/facilitator" component={FacilitatorDashboard} />
        <Route path="/facilitator/module/:weekNumber" component={FacilitatorModule} />
        <Route path="/facilitator/submission/:userId/:weekNumber" component={SubmissionView} />
        <Route path="/admin/submission/:userId/:weekNumber" component={SubmissionView} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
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
