import { motion } from "framer-motion";
import { ArrowRight, Calendar, FileText, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Join() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6">
            How to <span className="text-accent">Join</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Ready to start your leadership journey? Follow these simple steps to become part of the movement.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container px-4 max-w-5xl mx-auto">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-12">
              {[
                {
                  step: 1,
                  title: "Submit Application",
                  desc: "Fill out our comprehensive application form detailing your background and aspirations.",
                  icon: <FileText className="w-6 h-6 text-primary" />
                },
                {
                  step: 2,
                  title: "Initial Screening",
                  desc: "Our team reviews all applications to ensure alignment with program objectives.",
                  icon: <Calendar className="w-6 h-6 text-secondary-foreground" />
                },
                {
                  step: 3,
                  title: "Interview",
                  desc: "Shortlisted candidates are invited for a virtual interview with our program directors.",
                  icon: <MessageSquare className="w-6 h-6 text-accent" />
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 w-full md:w-auto p-6 bg-white rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                        0{item.step}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-slate-600 pl-14">{item.desc}</p>
                  </div>
                  
                  <div className="relative z-10 w-14 h-14 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center shadow-sm shrink-0">
                    {item.icon}
                  </div>
                  
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-20">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
              Start Application <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="mt-4 text-sm text-slate-500">Applications for Fall 2025 cohort close soon.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
