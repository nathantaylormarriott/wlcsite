import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Zap, Users, Mic, Heart, Scale, Sparkles, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroQuoteBg from "@assets/hero_1766277002019.webp";
import visionBg from "@assets/FLORA-Image_Upscaling-0a5b7832_1766279691886.webp";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function Mission() {
  const visionValues = [
    { 
      icon: Zap, 
      title: "Empowerment", 
      desc: "Encouraging women to realise their full potential and take ownership of their journeys.",
      gradient: "from-[#E07C50] to-[#D4694A]"
    },
    { 
      icon: Users, 
      title: "Sisterhood & Solidarity", 
      desc: "Standing together, supporting one another, and finding strength in our shared experiences.",
      gradient: "from-[#0F7B8A] to-[#0A5A66]"
    },
    { 
      icon: Mic, 
      title: "Voice & Visibility", 
      desc: "Ensuring women are heard in decision-making spaces and seen as key leaders.",
      gradient: "from-[#F5B5B5] to-[#E8A0A0]"
    },
    { 
      icon: Heart, 
      title: "Community & Purpose", 
      desc: "Working collaboratively towards a common goal of improving the lives around us.",
      gradient: "from-[#E8927C] to-[#D67E68]"
    },
    { 
      icon: Scale, 
      title: "Inclusion & Equity", 
      desc: "Championing fairness and creating environments where everyone feels they belong.",
      gradient: "from-[#8B5A3C] to-[#6B4530]"
    },
    { 
      icon: Sparkles, 
      title: "Growth & Reflection", 
      desc: "Committing to continuous learning and understanding ourselves to better lead others.",
      gradient: "from-[#457B9D] to-[#365F7A]"
    },
  ];

  const programmeMonths = [
    {
      month: 1,
      title: "Building Confidence & Voice",
      weeks: [
        { week: "01", content: "Welcome & orientation - goal setting, campaign intro, leadership reflections" },
        { week: "02", content: "Storytelling for impact - crafting your narrative" },
        { week: "03", content: "Overcoming imposter syndrome and fear of public speaking" },
        { week: "04", content: "Voice projection, body language, and stage presence" },
      ]
    },
    {
      month: 2,
      title: "Leadership in Action",
      weeks: [
        { week: "05", content: "Leadership styles - discovering your approach" },
        { week: "06", content: "Conflict resolution and decision-making" },
        { week: "07", content: "Emotional intelligence and active listening" },
        { week: "08", content: "Women in leadership panel" },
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

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      <SEO
        title="Mission & Vision"
        description="Discover the mission and vision behind Women Leading Change. We empower women through leadership development, community engagement, and advocacy training to create lasting social impact."
        path="/mission"
      />
      {/* Hero Section with Gradient */}
      <section className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/15 to-accent/10">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-secondary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 w-56 sm:w-80 h-56 sm:h-80 bg-primary rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6 sm:mb-8 tracking-tight">
              Mission & Vision
            </h1>
            <p className="text-base sm:text-xl md:text-2xl leading-relaxed text-slate-600 font-light max-w-4xl mx-auto px-2">
              "To empower women with the confidence, skills, and knowledge to influence their communities, participate in democracy, and lead positive change."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Vision Section with Background Image */}
      <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${visionBg})`, opacity: 0.45 }}
        />
        <div className="absolute inset-0 bg-white/60 z-0"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10 sm:mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 sm:mb-8">
              The Future We See
            </h2>
            <p className="text-base sm:text-xl text-slate-700 font-light italic leading-normal bg-white/70 backdrop-blur-sm rounded-xl py-3 sm:py-4 px-4 sm:px-6 inline-block shadow-sm">
              "A world where women's voices shape every level of community and public life, creating fair, safe, empowered, and inclusive societies."
            </p>
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {visionValues.map((value, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-transparent hover:border-accent/30 bg-white h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-20 sm:w-24 h-20 sm:h-24 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full"></div>
                  <div className={`w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br ${value.gradient} rounded-xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg group-hover:scale-105 transition-transform`}>
                    <value.icon className="h-5 sm:h-7 w-5 sm:w-7 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3">{value.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{value.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Programme Details Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="text-accent font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 block">25-Week Journey</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 mb-3 sm:mb-4">
              Programme Details
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto px-2">
              A comprehensive curriculum designed to build your confidence, leadership skills, and community impact.
            </p>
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
                <Card className="p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-slate-50 h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full"></div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 min-w-[48px] min-h-[48px] bg-gradient-to-br from-[#3A8FB7] to-[#5BB5D5] text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg shadow-[#3A8FB7]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
                      {month.month}
                    </div>
                    <h4 className="font-bold text-sm text-[#457B9D] uppercase tracking-wide">{month.title}</h4>
                  </div>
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
                          <div className="flex items-start gap-3">
                            <div className="text-primary font-semibold min-w-[2.5rem] text-center flex-shrink-0">
                              <span className="block text-xs">Week</span>
                              <span className="block text-sm">{week.week}</span>
                            </div>
                            <div>
                              <span className="text-slate-600">{week.content}</span>
                              {('note' in week) && (week as { note?: string }).note && <span className="text-slate-400 text-xs block mt-1">({(week as { note?: string }).note})</span>}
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

      {/* Quote Section with Background Image */}
      <section className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroQuoteBg})` }}
        />
        <div className="absolute inset-0 bg-primary/50 z-[1]"></div>
        <div className="absolute -top-24 -right-24 w-64 sm:w-96 h-64 sm:h-96 bg-white opacity-10 rounded-full blur-3xl z-[1]"></div>
        <div className="absolute -bottom-24 -left-24 w-48 sm:w-72 h-48 sm:h-72 bg-black opacity-10 rounded-full blur-2xl z-[1]"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-[2]">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="text-xl sm:text-3xl md:text-5xl font-bold leading-tight mb-4 sm:mb-6 text-white px-2" style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif', fontStyle: 'italic' }}>
              "Rise with intention, not urgency, your growth is not a race, it is a&nbsp;reclamation"
            </h2>
            <div className="mt-6 sm:mt-10">
              <Link href="/join">
                <Button size="lg" className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white font-bold rounded-full px-8 sm:px-10 h-12 sm:h-14 shadow-lg hover:shadow-xl transition-all">
                  Join the Movement
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
