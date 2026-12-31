import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import heroPattern from "@assets/heroimage_1766254383074.webp";
import safeSpaceBg from "@assets/safe_space_commitments_background_1766276060781.webp";
import safeSpaceMobileBg from "@assets/FLORA-Image_Upscaling_Request-23b09a85_1766282891646.webp";
import { ArrowRight, Check, Heart, Lock, Scale, Handshake, Users, Crosshair, Star, Building2, Briefcase, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@shared/siteConfig";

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

const fadeInUp = {
  hidden: { opacity: 0, y: 5 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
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
      <SEO
        title="Free Women's Leadership Programme"
        description="Women Leading Change is a free 25-week leadership development programme for women, run by Saathi House (Registered Charity No. 1114219). Build confidence, develop leadership skills, and create lasting impact in your community."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 opacity-[0.32]"
          style={{ backgroundImage: `url(${heroPattern})` }}
        />
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-block py-2 px-5 rounded-full bg-accent text-white text-xs sm:text-sm font-bold mb-4 sm:mb-6 tracking-wider" 
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.15)" }}
            >
              EMPOWERMENT • ADVOCACY • LEADERSHIP
            </motion.span>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-slate-900 mb-4 sm:mb-6 leading-tight" 
              style={{ textShadow: "0 2px 8px rgba(255,255,255,0.6)" }}
            >
              Women Leading <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent" style={{ textShadow: "none", WebkitTextStroke: "0" }}>
                Change
              </span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg sm:text-xl md:text-2xl text-slate-700 mb-4 sm:mb-6 max-w-2xl mx-auto font-semibold leading-relaxed px-2" 
              style={{ textShadow: "0 1px 6px rgba(255,255,255,0.5)" }}
            >
              A transformative journey for women ready to step into their power, lead with purpose, and create lasting impact.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-sm sm:text-base text-slate-700 mb-8 sm:mb-10 max-w-xl mx-auto font-medium px-2"
            >
              Next cohort: {siteConfig.programme.cohortDatesLabel} · {siteConfig.programme.weeks} weeks · {siteConfig.programme.places} places · women {siteConfig.programme.eligibilityAgeText}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Link href="/register-interest">
                <Button size="lg" className="w-full sm:w-auto rounded-full px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg bg-[#457B9D] hover:bg-[#3a6a89] text-white border border-white shadow-xl">
                  Register your interest
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
              <Link href="/join">
                <Button size="lg" className="w-full sm:w-auto rounded-full px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-xl shadow-[#d98bb8]/20">
                  Join the Movement
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
              <Link href="/mission">
                <Button size="lg" className="w-full sm:w-auto rounded-full px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-xl shadow-[#d98bb8]/20">
                  Our Mission
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Women Leading Change Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-4 sm:space-y-6"
            >
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">About Women Leading Change</h2>
              <div className="w-16 sm:w-20 h-1 bg-accent rounded"></div>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Women Leading Change (WLC) is more than just a course; it's a movement. We bring together women from diverse backgrounds to build confidence, develop leadership skills, and tackle the issues that matter most to them. Through workshops, mentorship, and practical projects, participants learn to navigate complex systems and advocate effectively for themselves and others.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
              <Card className="p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-100 relative overflow-hidden bg-white">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full"></div>
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="p-3 sm:p-4 bg-gradient-to-br from-[#E85A7E] to-[#D64D6F] rounded-xl text-white shadow-lg shadow-[#E85A7E]/30">
                    <Crosshair className="h-5 sm:h-7 w-5 sm:w-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">Aim of the Programme</h3>
                </div>
                <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-6">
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
      <section className="py-12 sm:py-16 md:py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
            {/* Who Is It For? */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 h-full relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-accent/15 to-transparent rounded-bl-full"></div>
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="p-3 sm:p-4 bg-gradient-to-br from-[#E8927C] to-[#F5B5B5] rounded-xl text-white shadow-lg shadow-[#E8927C]/30">
                    <Users className="h-5 sm:h-7 w-5 sm:w-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">Who Is It For?</h3>
                </div>
                <p className="text-sm sm:text-base text-slate-600 mb-3 sm:mb-4">
                  This programme is designed for any woman {siteConfig.programme.eligibilityAgeText} who lives in the local area and has a passion for making a difference.
                </p>
                <p className="text-sm sm:text-base text-slate-600 mb-3 sm:mb-4">
                  You don't need previous experience in politics or activism. We are looking for potential, commitment, and a willingness to learn and grow with others.
                </p>
                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  Whether you are a student, a mother, a professional, or retired — your voice matters.
                </p>
              </Card>
            </motion.div>
            
            {/* What You Will Gain - Now aligned with header */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            >
              <Card className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 h-full relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-secondary/30 to-transparent rounded-bl-full"></div>
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="p-3 sm:p-4 bg-gradient-to-br from-[#5ECEC6] to-[#0F7B8A] rounded-xl text-white shadow-lg shadow-[#5ECEC6]/30">
                    <Check className="h-5 sm:h-7 w-5 sm:w-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900">What You Will Gain</h3>
                </div>
                <ul className="space-y-3 sm:space-y-4">
                  {whatYouWillGain.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="flex-shrink-0 h-7 sm:h-8 w-7 sm:w-8 rounded-lg bg-gradient-to-br from-[#5ECEC6]/30 to-[#0F7B8A]/20 flex items-center justify-center text-[#0F7B8A] mt-0.5 mr-2 sm:mr-3 shadow-sm">
                        <item.icon className="h-3.5 sm:h-4 w-3.5 sm:w-4" />
                      </span>
                      <span className="text-sm sm:text-base text-slate-600">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect Section - Simplified month headers only */}
      <section className="py-16 sm:py-20 md:py-24 overflow-hidden" style={{ backgroundColor: '#faf5f3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">What to Expect</h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-700">A transformative 25-week journey across 6 months</p>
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
                    <div className="w-12 h-12 bg-gradient-to-br from-[#3A8FB7] to-[#5BB5D5] text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-[#3A8FB7]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
                      {month.month}
                    </div>
                    <div>
                      <span className="text-xs font-bold tracking-wider text-[#457B9D] uppercase">{month.title}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 5 }}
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
      <section className="py-12 sm:py-16 md:py-20 relative">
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
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Card className="rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl border-t-4 border-accent bg-white/95 backdrop-blur-sm">
              <div className="mb-4 sm:mb-6">
                <div className="inline-flex p-3 sm:p-4 bg-gradient-to-br from-[#E8927C] to-[#F5B5B5] rounded-xl text-white shadow-lg shadow-[#E8927C]/30">
                  <Heart className="h-6 sm:h-8 w-6 sm:w-8" />
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mb-4 sm:mb-6">Safe Space Commitments</h2>
              <p className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8">
                We are committed to creating an environment where every woman feels safe to speak, share, and grow.
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                {safeSpaceValues.map((value, i) => (
                  <span key={i} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-50 rounded-full text-sm sm:text-base text-slate-900 font-medium flex items-center gap-1.5 sm:gap-2 border border-slate-100">
                    <value.icon className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-accent" />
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
