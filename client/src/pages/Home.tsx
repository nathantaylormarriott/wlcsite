import { motion } from "framer-motion";
import heroPattern from "@assets/heroimage_1766254383074.webp";
import safeSpaceBg from "@assets/safe_space_commitments_background_1766276060781.webp";
import { ArrowRight, Check, Heart, Lock, Scale, Handshake, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";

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
  const whatYouWillGain = [
    "Enhance personal confidence and public speaking abilities.",
    "Understand local government structures and civic participation.",
    "Develop practical project management and campaigning skills.",
    "Foster a supportive network of peers and mentors."
  ];

  const timeline = [
    { week: "1", title: "Weeks 1-6", desc: "Self-Discovery & Confidence Building" },
    { week: "2", title: "Weeks 7-12", desc: "Understanding Civic Structures & Power" },
    { week: "3", title: "Weeks 13-18", desc: "Campaigning & Project Planning" },
    { week: "25", title: "Graduation", desc: "Presentation of Community Projects" },
  ];

  const safeSpaceValues = [
    { icon: Lock, label: "Confidentiality" },
    { icon: Heart, label: "Kindness" },
    { icon: Scale, label: "No Judgement" },
    { icon: Handshake, label: "Respect" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 opacity-[0.37]"
          style={{ backgroundImage: `url(${heroPattern})` }}
        />
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block py-2 px-5 rounded-full bg-accent text-white text-sm font-bold mb-6 tracking-wider" style={{ textShadow: "0 1px 4px rgba(0,0,0,0.15)" }}>
              EMPOWERMENT • ADVOCACY • LEADERSHIP
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6 leading-tight" style={{ textShadow: "0 2px 8px rgba(255,255,255,0.6)" }}>
              Women Leading <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent" style={{ filter: "drop-shadow(0 2px 4px rgba(255,255,255,0.5))" }}>
                Change
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-700 mb-10 max-w-2xl mx-auto font-semibold leading-relaxed" style={{ textShadow: "0 1px 6px rgba(255,255,255,0.5)" }}>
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
                <Button size="lg" className="rounded-full px-8 h-14 text-lg bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
                  Our Mission
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Women Leading Change Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold font-display text-slate-900">About Women Leading Change</h2>
              <div className="w-20 h-1 bg-accent rounded"></div>
              <p className="text-lg text-slate-600 leading-relaxed">
                Women Leading Change (WLC) is more than just a course; it's a movement. We bring together women from diverse backgrounds to build confidence, develop leadership skills, and tackle the issues that matter most to them. Through workshops, mentorship, and practical projects, participants learn to navigate complex systems and advocate effectively for themselves and others.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-secondary/30 rounded-lg text-primary">
                    <Target className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-slate-900">Aim of the Programme</h3>
                </div>
                <p className="text-slate-600 mb-6">
                  To create a sustainable network of women leaders who are equipped with the knowledge, tools, and support system to drive positive social change within their local communities and beyond.
                </p>
                <Link href="/mission" className="flex items-center gap-2 text-primary font-medium group">
                  <span>Read our full mission</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What You Will Gain Section - Swapped layout */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Who Is It For? - Now on the left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 rounded-2xl border border-slate-200 bg-slate-50 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-accent/20 rounded-lg text-accent">
                    <Users className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-slate-900">Who Is It For?</h3>
                </div>
                <p className="text-slate-600 mb-4">
                  This programme is designed for any woman aged 18+ who lives in the local area and has a passion for making a difference.
                </p>
                <p className="text-slate-600 mb-4">
                  You don't need previous experience in politics or activism. We are looking for potential, commitment, and a willingness to learn and grow with others.
                </p>
                <p className="font-semibold text-slate-900">
                  Whether you are a student, a mother, a professional, or retired — your voice matters.
                </p>
              </Card>
            </motion.div>
            
            {/* What You Will Gain - Now on the right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-8">What You Will Gain</h3>
              <ul className="space-y-4">
                {whatYouWillGain.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-secondary/30 flex items-center justify-center text-primary mt-1 mr-3">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect Section - Reduced background intensity */}
      <section className="py-24 overflow-hidden" style={{ backgroundColor: '#f0e4de' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold font-display text-slate-900">What to Expect</h2>
            <p className="mt-4 text-slate-700">A journey of growth spanning 25 weeks</p>
          </motion.div>
          
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-white/60 -translate-y-1/2 rounded-full"></div>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10"
            >
              {timeline.map((phase, i) => (
                <motion.div key={i} variants={itemVariants} className="h-full">
                  <Card className="p-6 rounded-xl border border-slate-200 text-center shadow-sm hover:shadow-md transition-shadow group bg-white h-full flex flex-col min-h-[200px]">
                    <div className="w-12 h-12 mx-auto bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shadow-lg group-hover:scale-110 transition-transform">
                      {phase.week}
                    </div>
                    <h4 className="font-bold text-lg mb-2 text-slate-900">{phase.title}</h4>
                    <p className="text-sm text-slate-600 flex-grow">{phase.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safe Space Commitments Section */}
      <section className="py-20 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${safeSpaceBg})` }}
        />
        <div className="absolute inset-0 bg-white/80 z-0"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="rounded-2xl p-10 shadow-xl border-t-4 border-accent bg-white/95 backdrop-blur-sm">
              <div className="mb-6">
                <Heart className="h-12 w-12 text-accent mx-auto" />
              </div>
              <h2 className="text-3xl font-bold font-display text-slate-900 mb-6">Safe Space Commitments</h2>
              <p className="text-lg text-slate-600 mb-8">
                We are committed to creating an environment where every woman feels safe to speak, share, and grow.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {safeSpaceValues.map((value, i) => (
                  <span key={i} className="px-4 py-2 bg-slate-50 rounded-full text-slate-900 font-medium flex items-center gap-2 border border-slate-100">
                    <value.icon className="h-4 w-4 text-accent" />
                    {value.label}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
