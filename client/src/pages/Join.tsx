import { useState } from "react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, GraduationCap, BookOpen, Users, Award, ClipboardList, Phone, FileCheck, Package, FileText, Video, Shield, Handshake, ChevronDown, ArrowRight } from "lucide-react";
import quoteBackground from "@assets/qoute_background_1766279935089.webp";
import cloudsBg from "@assets/clouds_1766286665128.webp";
import { siteConfig } from "@shared/siteConfig";
import { Link } from "wouter";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 text-left font-medium text-slate-900 flex items-center justify-between gap-4"
        data-testid={`faq-trigger-${question.slice(0, 20)}`}
      >
        <span>{question}</span>
        <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-5 text-slate-600">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function Join() {
  const [activeTab, setActiveTab] = useState<"participants" | "facilitators">("participants");

  const participantSteps = [
    { step: 1, title: "Online Application", desc: "Complete a simple form sharing your interest and background.", icon: ClipboardList },
    { step: 2, title: "Intro Call", desc: "A friendly 15-minute chat to discuss your goals and answer questions.", icon: Phone },
    { step: 3, title: "Enrolment", desc: "Confirm your spot and complete necessary registration paperwork.", icon: FileCheck },
    { step: 4, title: "Welcome Pack", desc: "Receive your course materials and access to the online portal.", icon: Package },
  ];

  const facilitatorSteps = [
    { step: 1, title: "Interest Form", desc: "Submit an inquiry detailing your expertise and experience.", icon: FileText },
    { step: 2, title: "Interview", desc: "Meet with programme directors to align values and approach.", icon: Video },
    { step: 3, title: "Safeguarding", desc: "Complete DBS check and safeguarding training.", icon: Shield },
    { step: 4, title: "Onboarding", desc: "Attend orientation and receive facilitator resources.", icon: Handshake },
  ];

  const eligibility = [
    { title: `Women ${siteConfig.programme.eligibilityAgeText}`, desc: "Open to all women residing in the local area." },
    { title: "No Prior Experience Needed", desc: "We welcome beginners and seasoned leaders alike." },
    { title: "Commitment to Growth", desc: "Must be able to attend 80% of workshop sessions." },
  ];

  const benefits = [
    { title: "Weekly Workshops", icon: GraduationCap },
    { title: "Course Workbook", icon: BookOpen },
    { title: "Networking", icon: Users },
    { title: "Graduation", icon: Award },
  ];

  const facilitatorEligibility = [
    { title: "Professional Experience", desc: "Background in community work, education, or leadership." },
    { title: "Passion for Mentoring", desc: "Genuine desire to support women's development." },
    { title: "Availability", desc: "Able to commit to the programme schedule." },
  ];

  const facilitatorBenefits = [
    { title: "Training Provided", icon: GraduationCap },
    { title: "Resource Pack", icon: BookOpen },
    { title: "Network Access", icon: Users },
    { title: "Recognition", icon: Award },
  ];

  const faqs = [
    { q: "When does the next cohort run?", a: `The January 2027 cohort runs ${siteConfig.programme.cohortDatesLabel} across ${siteConfig.programme.weeks} weeks, with ${siteConfig.programme.places} participant places.` },
    { q: "What is the time commitment required?", a: "The programme runs for 25 weeks with weekly 2-hour sessions. We ask participants to commit to attending at least 80% of sessions." },
    { q: "Is there a cost to join the programme?", a: "No, the Women Leading Change programme is completely free for participants. All materials and trips are covered." },
    { q: "Where are the workshops held?", a: "Workshops are held at Saathi House and various community venues in Birmingham. Trip locations include Birmingham Council House and the House of Commons." },
    { q: "Is the venue accessible?", a: "Yes, all our venues are fully accessible. Please let us know of any specific requirements when you apply." },
  ];

  const currentSteps = activeTab === "participants" ? participantSteps : facilitatorSteps;
  const currentEligibility = activeTab === "participants" ? eligibility : facilitatorEligibility;
  const currentBenefits = activeTab === "participants" ? benefits : facilitatorBenefits;

  return (
    <div className="flex flex-col min-h-screen pt-20">
      <SEO
        title="How to Join"
        description="Join the Women Leading Change programme. A free 25-week leadership course for women covering confidence building, public speaking, conflict resolution, advocacy, and community action. Apply now."
        path="/join"
      />
      {/* Hero Section with Gradient */}
      <section className="relative py-10 sm:py-16 md:py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-secondary/20 to-accent/10">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-56 sm:w-80 h-56 sm:h-80 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 text-slate-900 leading-tight">
              Join Our Movement
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8 sm:mb-12 px-2">
              Whether you're looking to develop your leadership skills or mentor the next generation, there is a place for you at Saathi House.
            </p>
            
            {/* Tab Switcher */}
            <div className="inline-flex p-1 sm:p-1.5 bg-white border border-slate-200 rounded-full shadow-lg">
              <button
                onClick={() => setActiveTab("participants")}
                className={`px-4 sm:px-8 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                  activeTab === "participants"
                    ? "bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white shadow-md border border-white"
                    : "text-slate-500 hover:text-[#d98bb8]"
                }`}
                data-testid="tab-participants"
              >
                Become a Participant
              </button>
              <button
                onClick={() => setActiveTab("facilitators")}
                className={`px-4 sm:px-8 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                  activeTab === "facilitators"
                    ? "bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] text-white shadow-md border border-white"
                    : "text-slate-500 hover:text-[#d98bb8]"
                }`}
                data-testid="tab-facilitators"
              >
                Become a Facilitator
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          {/* Process Steps */}
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12"
          >
            {currentSteps.map((step, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group bg-white h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 sm:w-24 h-20 sm:h-24 bg-gradient-to-br from-secondary/20 to-transparent rounded-bl-full"></div>
                  <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-xl flex items-center justify-center mb-4 sm:mb-6 text-lg sm:text-xl font-bold transition-all duration-300 ${
                    activeTab === "participants" 
                      ? "bg-gradient-to-br from-[#E8927C]/25 to-[#F5B5B5]/15 text-[#E07C50] group-hover:from-[#E8927C] group-hover:to-[#E07C50] group-hover:text-white group-hover:shadow-lg"
                      : "bg-gradient-to-br from-[#5ECEC6]/30 to-[#0F7B8A]/15 text-[#0F7B8A] group-hover:from-[#0F7B8A] group-hover:to-[#5ECEC6] group-hover:text-white group-hover:shadow-lg"
                  }`}>
                    {step.step}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold mb-2 sm:mb-3 text-slate-900">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500">{step.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Quote Section - Moved between steps and two-column section */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden my-10 sm:my-16"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center z-0"
              style={{ backgroundImage: `url(${quoteBackground})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-primary/50 z-0"></div>
            <div className="relative z-10 py-10 sm:py-14 px-4 sm:px-8 text-center">
              <h3 className="text-lg sm:text-xl md:text-3xl font-bold text-white max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif', fontStyle: 'italic' }}>
                "Strength is not about being unbreakable; it's about becoming unshakeable in who you are."
              </h3>
            </div>
          </motion.div>

          {/* Two Column Section */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch mb-12 sm:mb-20">
            {/* Who Can Join / Eligibility */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl shadow-lg border border-slate-200 relative overflow-hidden bg-white h-full">
                <div className="absolute top-0 right-0 w-28 sm:w-40 h-28 sm:h-40 bg-gradient-to-br from-accent/15 to-transparent rounded-bl-full"></div>
                <h2 className="font-display text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-slate-900">
                  {activeTab === "participants" ? "Who Can Join?" : "Who Can Facilitate?"}
                </h2>
                <ul className="space-y-4 sm:space-y-6 relative z-10">
                  {currentEligibility.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 sm:gap-4">
                      <div className="mt-1 bg-gradient-to-br from-[#E8927C]/35 to-[#F5B5B5]/20 p-1 sm:p-1.5 rounded-full flex-shrink-0">
                        <Check className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-[#E07C50]" />
                      </div>
                      <div>
                        <strong className="block text-slate-900 text-sm sm:text-base mb-0.5 sm:mb-1">{item.title}</strong>
                        <span className="text-slate-600 text-xs sm:text-sm">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Programme Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            >
              <Card className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl shadow-lg border border-secondary/30 relative overflow-hidden bg-gradient-to-br from-secondary/15 to-secondary/5 h-full">
                <div className="absolute bottom-0 left-0 w-28 sm:w-40 h-28 sm:h-40 bg-gradient-to-tr from-white/50 to-transparent rounded-tr-full"></div>
                <h2 className="font-display text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-slate-900">
                  {activeTab === "participants" ? "Programme Benefits" : "Facilitator Benefits"}
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 relative z-10">
                  {currentBenefits.map((benefit, i) => (
                    <div key={i} className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                      <benefit.icon className="h-5 sm:h-7 w-5 sm:w-7 text-[#0F7B8A] mb-2 sm:mb-3" />
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900">{benefit.title}</h4>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* CTA Section - Cloud background with dark overlay */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-12 sm:mb-20"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center z-0"
              style={{ backgroundImage: `url(${cloudsBg})` }}
            />
            <div className="absolute inset-0 bg-slate-800/50 z-0"></div>
            <div className="relative z-10 py-10 sm:py-16 px-4 sm:px-8 text-center">
              <motion.div
                initial={{ scale: 0.95 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-block py-1 sm:py-1.5 px-3 sm:px-4 rounded-full bg-white/15 text-white/90 text-[10px] sm:text-xs font-bold tracking-wide mb-4 sm:mb-6 border border-white/25 uppercase backdrop-blur-sm">
                  {activeTab === "participants" ? "January 2027 cohort" : "Facilitators Wanted"}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-3 sm:mb-4">
                  Ready to start your journey?
                </h3>
                <p className="text-white/80 mb-6 sm:mb-10 text-sm sm:text-lg max-w-xl mx-auto px-2 font-medium">
                  {activeTab === "participants" 
                    ? "Take the first step towards becoming the leader you were meant to be."
                    : "Share your expertise and help shape the next generation of women leaders."
                  }
                </p>
                <Link href={activeTab === "participants" ? "/register-interest" : "/join"}>
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-accent hover:text-white font-bold rounded-full px-8 sm:px-12 h-12 sm:h-14 shadow-xl text-base sm:text-lg transition-all group"
                    data-testid="button-apply"
                  >
                    {activeTab === "participants" ? "Register your interest" : "Express Interest"}
                    <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-center mb-6 sm:mb-10 text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {faqs.map((faq, i) => (
                <FAQItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
