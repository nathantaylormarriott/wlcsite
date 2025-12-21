import { motion } from "framer-motion";
import heroPattern from "@assets/heroimage_1766254383074.webp";
import safeSpaceBg from "@assets/safe_space_commitments_background_1766276060781.webp";
import { ArrowRight, Check, Heart, Lock, Scale, Handshake, Users, Target, Calendar, MapPin } from "lucide-react";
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

  const programmeMonths = [
    {
      month: 1,
      title: "Building Confidence & Voice",
      weeks: [
        { week: "01", content: "Welcome & orientation - goal setting, campaign intro, leadership reflections" },
        { week: "02", content: "Storytelling for impact - crafting your narrative" },
        { week: "03", content: "Overcoming imposter syndrome and fear of public speaking" },
        { week: "04", content: "Voice projection, body language, and stage presence", note: "Guest: local drama coach or public speaker" },
      ]
    },
    {
      month: 2,
      title: "Leadership in Action",
      weeks: [
        { week: "05", content: "Leadership styles - discovering your approach" },
        { week: "06", content: "Conflict resolution and decision-making" },
        { week: "07", content: "Emotional intelligence and active listening" },
        { week: "08", content: "Women in leadership panel", note: "Local councillors, business leaders" },
      ]
    },
    {
      month: 3,
      title: "Political Literacy & Local Democracy",
      weeks: [
        { week: "", content: "Trip to Birmingham Council House", isTrip: true, date: "03/03/26" },
        { week: "09", content: "How local councils operate - structures and elections" },
        { week: "10", content: "Role of councillors, MPs, and community boards" },
        { week: "11", content: "Understanding Elections - How to vote, How to register, Lead others to vote" },
        { week: "12", content: "Mock council session - debating a local issue" },
      ]
    },
    {
      month: 4,
      title: "Understanding Rights & Responsibilities",
      weeks: [
        { week: "13", content: "Introduction to the Equality Act - rights, protected characteristics" },
        { week: "14", content: "Recognising and challenging discrimination" },
        { week: "", content: "Trip to House of Commons", isTrip: true, date: "09/04/26" },
        { week: "15", content: "Safeguarding principles and responsibilities" },
        { week: "16", content: "Case study workshop - ethical dilemmas" },
      ]
    },
    {
      month: 5,
      title: "Advocacy & Community Action",
      weeks: [
        { week: "17", content: "Introduction to advocacy - identifying local issues" },
        { week: "18", content: "Campaign planning and messaging" },
        { week: "", content: "Media Trip", isTrip: true, date: "12/05/26" },
        { week: "19", content: "Partnership building - working with community groups and media" },
        { week: "20", content: "Guest speaker - grassroots organisation or local campaign leader" },
        { week: "21", content: "WFH week to work on project with support from tutors" },
      ]
    },
    {
      month: 6,
      title: "Impact, Networking & Legacy",
      weeks: [
        { week: "22", content: "Presenting advocacy projects - public speaking showcase" },
        { week: "23", content: "Personal development planning - next steps in leadership" },
        { week: "24", content: "Networking event with local councillors, MPs, and organisations" },
        { week: "25", content: "Celebration & certificates - reflection circle, alumni network launch" },
      ]
    },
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

      {/* What You Will Gain Section */}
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
            
            {/* What You Will Gain */}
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

      {/* What to Expect Section - Detailed 6-month programme */}
      <section className="py-24 overflow-hidden" style={{ backgroundColor: '#f5ebe6' }}>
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {programmeMonths.map((month, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                      {month.month}
                    </div>
                    <h4 className="font-bold text-lg text-slate-900">Month {month.month}</h4>
                  </div>
                  <h5 className="text-primary font-semibold mb-4 text-sm uppercase tracking-wide">{month.title}</h5>
                  <ul className="space-y-3">
                    {month.weeks.map((week, j) => (
                      <li key={j} className={`text-sm ${week.isTrip ? 'bg-accent/10 p-2 rounded-lg border border-accent/20' : ''}`}>
                        {week.isTrip ? (
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="font-medium text-slate-900">{week.content}</span>
                              {week.date && <span className="text-accent text-xs ml-2">({week.date})</span>}
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start gap-2">
                            <span className="text-primary font-semibold min-w-[3rem]">Week {week.week}:</span>
                            <div>
                              <span className="text-slate-600">{week.content}</span>
                              {week.note && <span className="text-slate-400 text-xs block mt-1">({week.note})</span>}
                            </div>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </motion.div>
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
