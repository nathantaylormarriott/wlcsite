import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, GraduationCap, BookOpen, Users, Award, UserPlus, ClipboardList, Phone, FileCheck, Package, FileText, Video, Shield, Handshake, ChevronDown } from "lucide-react";
import quoteBackground from "@assets/qoute_background_1766279935089.webp";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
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
    { title: "Women aged 18+", desc: "Open to all women residing in the local area." },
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
    { q: "What is the time commitment required?", a: "The programme runs for 25 weeks with weekly 2-hour sessions. We ask participants to commit to attending at least 80% of sessions." },
    { q: "Is there a cost to join the programme?", a: "No, the Women Leading Change programme is completely free for participants. All materials and trips are covered." },
    { q: "Where are the workshops held?", a: "Workshops are held at Saathi House and various community venues in Birmingham. Trip locations include Birmingham Council House and the House of Commons." },
    { q: "Is the venue accessible?", a: "Yes, all our venues are fully accessible. Please let us know of any specific requirements when you apply." },
  ];

  const currentSteps = activeTab === "participants" ? participantSteps : facilitatorSteps;
  const currentEligibility = activeTab === "participants" ? eligibility : facilitatorEligibility;
  const currentBenefits = activeTab === "participants" ? benefits : facilitatorBenefits;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-slate-50 to-secondary/10">
        <div className="absolute inset-0 z-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23457B9D' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-accent/15 text-accent text-xs font-bold tracking-wide mb-6 border border-accent/30 uppercase">
              Women Leading Change
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 text-slate-900 leading-tight">
              Join Our Movement
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-12">
              Whether you're looking to develop your leadership skills or mentor the next generation, there is a place for you at Saathi House.
            </p>
            
            {/* Tab Switcher */}
            <div className="inline-flex p-1.5 bg-white border border-slate-200 rounded-full shadow-sm">
              <button
                onClick={() => setActiveTab("participants")}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeTab === "participants"
                    ? "bg-primary text-white shadow-md"
                    : "text-slate-500 hover:text-primary"
                }`}
                data-testid="tab-participants"
              >
                Become a Participant
              </button>
              <button
                onClick={() => setActiveTab("facilitators")}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeTab === "facilitators"
                    ? "bg-primary text-white shadow-md"
                    : "text-slate-500 hover:text-primary"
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Process Steps */}
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 mt-12"
        >
          {currentSteps.map((step, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 group bg-white h-full">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-xl font-bold transition-colors ${
                  activeTab === "participants" 
                    ? "bg-accent/15 text-accent group-hover:bg-accent group-hover:text-white"
                    : "bg-secondary/20 text-primary group-hover:bg-primary group-hover:text-white"
                }`}>
                  {step.step}
                </div>
                <h3 className="font-display text-lg font-bold mb-3 text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-500">{step.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Two Column Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start mb-24">
          {/* Who Can Join / Eligibility */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-10 md:p-12 rounded-3xl shadow-lg border border-slate-200 relative overflow-hidden bg-white">
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full -mr-10 -mt-10 blur-3xl"></div>
              <h2 className="font-display text-3xl font-bold mb-8 text-slate-900">
                {activeTab === "participants" ? "Who Can Join?" : "Who Can Facilitate?"}
              </h2>
              <ul className="space-y-6 relative z-10">
                {currentEligibility.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-accent/20 p-1 rounded-full flex-shrink-0">
                      <Check className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-lg mb-1">{item.title}</strong>
                      <span className="text-slate-600">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Programme Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-10 md:p-12 rounded-3xl shadow-inner border border-secondary/30 relative overflow-hidden bg-secondary/10">
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/40 rounded-full -ml-10 -mb-10 blur-3xl"></div>
              <h2 className="font-display text-3xl font-bold mb-8 text-slate-900">
                {activeTab === "participants" ? "Programme Benefits" : "Facilitator Benefits"}
              </h2>
              <div className="grid grid-cols-2 gap-5 relative z-10">
                {currentBenefits.map((benefit, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-white shadow-sm border border-slate-100">
                    <benefit.icon className="h-8 w-8 text-primary mb-3" />
                    <h4 className="font-bold text-base text-slate-900">{benefit.title}</h4>
                  </div>
                ))}
                <div className="col-span-2 p-5 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center gap-4">
                  <UserPlus className="h-8 w-8 text-primary" />
                  <h4 className="font-bold text-base text-slate-900">Alumni Community Access</h4>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden mb-20"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: `url(${quoteBackground})` }}
          />
          <div className="absolute inset-0 bg-primary/60 z-0"></div>
          <div className="relative z-10 py-20 px-8 text-center">
            <h3 className="text-2xl md:text-4xl font-bold text-white max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif', fontStyle: 'italic' }}>
              "Strength is not about being unbreakable; it's about becoming unshakeable in who you are."
            </h3>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-16 bg-slate-900 rounded-3xl relative overflow-hidden mb-20"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 transform rotate-12 scale-150">
            <Users className="h-32 w-32 text-white" />
          </div>
          <div className="relative z-10 px-6">
            <h3 className="text-3xl font-display font-bold text-white mb-4">Ready to start your journey?</h3>
            <p className="text-slate-300 mb-8 text-lg">
              {activeTab === "participants" 
                ? "Applications for the Autumn Cohort are now open."
                : "We're looking for passionate facilitators to join our team."
              }
            </p>
            <Button 
              size="lg" 
              className="bg-white text-slate-900 hover:bg-accent hover:text-white font-bold rounded-full px-10 h-14 shadow-lg text-lg transition-all"
              data-testid="button-apply"
            >
              {activeTab === "participants" ? "Apply Now" : "Express Interest"}
            </Button>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-display font-bold text-center mb-10 text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
