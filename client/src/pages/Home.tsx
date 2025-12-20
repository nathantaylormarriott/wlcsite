import { motion } from "framer-motion";
import heroPattern from "@assets/heroimage_1766254383074.webp";
import { ArrowRight, CheckCircle2, Shield, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 opacity-30"
          style={{ backgroundImage: `url(${heroPattern})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white z-0" />
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold mb-6">
              Empowering Future Leaders
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6 leading-tight">
              Women Leading <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Change
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              A transformative journey for women ready to step into their power, lead with purpose, and create lasting impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/join">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
                  Join the Movement
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/mission">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg border-2 hover:bg-secondary/10">
                  Our Mission
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
        >
          <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-slate-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/30 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
                {/* Placeholder for group image - replacing with decorative div as per no stock policy unless provided */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-100 to-slate-200 aspect-[4/3] flex items-center justify-center border border-white/50">
                   <div className="text-center p-8">
                      <Users className="w-20 h-20 text-primary/40 mx-auto mb-4" />
                      <p className="text-slate-500 font-medium">Community of Leaders</p>
                   </div>
                   {/* If there was a specific group image URL provided in requirements, use it here instead */}
                   {/* <img src="URL_FROM_HTML" alt="Women group" className="object-cover w-full h-full" /> */}
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-6">About WLC</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Women Leading Change (WLC) is more than a program; it's a movement dedicated to unearthing the leadership potential within every woman. We believe that leadership isn't just a title—it's an action, a mindset, and a responsibility.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our curriculum combines practical skills training, mentorship, and deep personal development work to create holistic leaders ready to tackle the challenges of tomorrow.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <h3 className="text-3xl font-bold text-primary mb-1">500+</h3>
                  <p className="text-sm text-slate-500">Alumni Network</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <h3 className="text-3xl font-bold text-accent mb-1">12+</h3>
                  <p className="text-sm text-slate-500">Countries Represented</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Aim & Objectives</h2>
            <p className="text-slate-600 text-lg">
              Our program is designed to provide comprehensive support and structured growth pathways for emerging leaders.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Target className="w-10 h-10 text-primary" />,
                title: "Skill Development",
                desc: "Mastering the core competencies of modern leadership including strategic thinking, negotiation, and public speaking."
              },
              {
                icon: <Users className="w-10 h-10 text-secondary-foreground" />,
                title: "Network Building",
                desc: "Creating a powerful ecosystem of peers, mentors, and industry leaders to support your career trajectory."
              },
              {
                icon: <Shield className="w-10 h-10 text-accent" />,
                title: "Confidence & Resilience",
                desc: "Cultivating the inner strength to lead authentically and navigate challenges with grace and determination."
              }
            ].map((item, i) => (
              <motion.div key={i} variants={itemVariants} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Safe Space Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/10 -skew-x-12 transform origin-top" />
        
        <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-10 text-center">
              Safe Space Commitments
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Confidentiality is paramount in all sessions",
                "Non-judgmental listening and support",
                "Respect for diverse perspectives and backgrounds",
                "Freedom to express authentic self",
                "Constructive feedback culture",
                "Zero tolerance for discrimination"
              ].map((commitment, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary mr-4 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{commitment}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="container relative z-10 px-4">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Lead?</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10">
            Join the next cohort of Women Leading Change and start your transformation today.
          </p>
          <Link href="/join">
            <Button size="lg" className="bg-accent text-slate-900 hover:bg-accent/90 border-0 rounded-full px-10 h-14 text-lg font-semibold shadow-xl">
              Apply Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
