import { motion } from "framer-motion";
import heroPattern from "@assets/heroimage_1766254383074.webp";
import safeSpaceBg from "@assets/safe_space_commitments_background_1766276060781.webp";
import safeSpaceMobileBg from "@assets/FLORA-Image_Upscaling_Request-23b09a85_1766282891646.webp";
import { ArrowRight, Check, Heart, Lock, Scale, Handshake, Users, Crosshair, Star, Building2, Briefcase, UsersRound } from "lucide-react";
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
    { text: "Enhance personal confidence and public speaking abilities.", icon: Star },
    { text: "Understand local government structures and civic participation.", icon: Building2 },
    { text: "Develop practical project management and campaigning skills.", icon: Briefcase },
    { text: "Foster a supportive network of peers and mentors.", icon: UsersRound },
  ];

  const programmeMonths = [
    { month: 1, title: "Building Confidence & Voice" },
    { month: 2, title: "Leadership in Action" },
    { month: 3, title: "Political Literacy & Local Democracy" },
    { month: 4, title: "Understanding Rights & Responsibilities" },
    { month: 5, title: "Advocacy & Community Action" },
    { month: 6, title: "Impact, Networking & Legacy" },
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent" style={{ textShadow: "none", WebkitTextStroke: "0" }}>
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
              <Card className="p-8 rounded-2xl shadow-lg border border-slate-100 relative overflow-hidden bg-white">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full"></div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-primary to-primary/80 rounded-xl text-white shadow-lg shadow-primary/25">
                    <Crosshair className="h-7 w-7" />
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

      {/* What You Will Gain Section - Headers aligned */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Who Is It For? */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 rounded-2xl border border-slate-200 bg-slate-50 h-full relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/15 to-transparent rounded-bl-full"></div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-accent to-accent/80 rounded-xl text-white shadow-lg shadow-accent/25">
                    <Users className="h-7 w-7" />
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
            
            {/* What You Will Gain - Now aligned with header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 rounded-2xl border border-slate-200 bg-slate-50 h-full relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/30 to-transparent rounded-bl-full"></div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-secondary to-primary/70 rounded-xl text-white shadow-lg shadow-secondary/25">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-slate-900">What You Will Gain</h3>
                </div>
                <ul className="space-y-4">
                  {whatYouWillGain.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="flex-shrink-0 h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary mt-0.5 mr-3 shadow-sm">
                        <item.icon className="h-4 w-4" />
                      </span>
                      <span className="text-slate-600">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect Section - Simplified month headers only */}
      <section className="py-24 overflow-hidden" style={{ backgroundColor: '#faf5f3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold font-display text-slate-900">What to Expect</h2>
            <p className="mt-4 text-slate-700">A transformative 25-week journey across 6 months</p>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {programmeMonths.map((month, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20 flex-shrink-0 group-hover:scale-105 transition-transform">
                      {month.month}
                    </div>
                    <div>
                      <span className="text-sm text-slate-500">Month {month.month}</span>
                      <h4 className="font-bold text-lg text-slate-900">{month.title}</h4>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/mission">
              <Button variant="outline" className="rounded-full px-6">
                View Full Programme Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Safe Space Commitments Section */}
      <section className="py-20 relative">
        {/* Desktop background */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 hidden md:block"
          style={{ backgroundImage: `url(${safeSpaceBg})` }}
        />
        {/* Mobile background */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 md:hidden"
          style={{ backgroundImage: `url(${safeSpaceMobileBg})`, opacity: 0.35 }}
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
                <div className="inline-flex p-4 bg-gradient-to-br from-accent to-accent/80 rounded-xl text-white shadow-lg shadow-accent/25">
                  <Heart className="h-8 w-8" />
                </div>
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
