import { motion } from "framer-motion";
import { Check, Zap, Users, Mic, Heart, Scale, Sparkles, Brain, MapPin, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroQuoteBg from "@assets/hero_1766277002019.webp";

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

export default function Mission() {
  const missionPoints = [
    "Equipping women with practical leadership frameworks.",
    "Building networks of support that transcend backgrounds.",
    "Advocating for policy changes that benefit women and families.",
    "Creating safe spaces for dialogue, learning, and growth."
  ];

  const visionValues = [
    { 
      icon: Zap, 
      title: "Empowerment", 
      desc: "Encouraging women to realise their full potential and take ownership of their journeys." 
    },
    { 
      icon: Users, 
      title: "Sisterhood & Solidarity", 
      desc: "Standing together, supporting one another, and finding strength in our shared experiences." 
    },
    { 
      icon: Mic, 
      title: "Voice & Visibility", 
      desc: "Ensuring women are heard in decision-making spaces and seen as key leaders." 
    },
    { 
      icon: Heart, 
      title: "Community & Purpose", 
      desc: "Working collaboratively towards a common goal of improving the lives around us." 
    },
    { 
      icon: Scale, 
      title: "Inclusion & Equity", 
      desc: "Championing fairness and creating environments where everyone feels they belong." 
    },
    { 
      icon: Sparkles, 
      title: "Growth & Reflection", 
      desc: "Committing to continuous learning and understanding ourselves to better lead others." 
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

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path className="text-secondary" d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor"></path>
          </svg>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-8 tracking-tight">
              Mission & Vision
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed text-slate-600 font-light max-w-4xl mx-auto">
              "To empower women with the confidence, skills, and knowledge to influence their communities, participate in democracy, and lead positive change."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-accent rounded-full"></span>
                Our Mission
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We are committed to creating a platform where women are not just participants but leaders. Our mission extends beyond education; it is about transformative action in the real world.
              </p>
              <ul className="space-y-4">
                {missionPoints.map((point, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start"
                  >
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-secondary/30 flex items-center justify-center text-primary mt-1 mr-3">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-slate-700">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <Card className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                    <Mic className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Voice & Action</h3>
                  <p className="text-slate-600">Turning potential into power.</p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-2 block">The Future We See</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-8">
              Our Vision
            </h2>
            <p className="text-xl text-slate-600 font-light italic leading-normal">
              "A world where women's voices shape every level of community and public life, creating fair, safe, empowered, and inclusive societies."
            </p>
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visionValues.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-accent/30 bg-white h-full">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6 shadow-sm">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{value.desc}</p>
                </Card>
              </motion.div>
            ))}
            
            {/* Courage & Authenticity - Wider card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="md:col-span-2 lg:col-span-3"
            >
              <Card className="p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-transparent hover:border-accent/30 bg-white">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex-shrink-0 flex items-center justify-center shadow-sm">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Courage & Authenticity</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Leading with bravery, staying true to our values, and daring to challenge the status quo even when it is difficult.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programme Details Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-2 block">25-Week Journey</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              Programme Details
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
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
                <Card className="p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-slate-50 h-full">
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

      {/* Quote Section with Background Image - Reduced blue overlay */}
      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroQuoteBg})` }}
        />
        <div className="absolute inset-0 bg-primary/60 z-0"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-black opacity-10 rounded-full blur-2xl"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6 text-white" style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif', fontStyle: 'italic' }}>
              "Ride with intention, not urgency, your growth is not a race, it is a reclamation"
            </h2>
            <div className="mt-10">
              <Link href="/join">
                <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-bold rounded-full px-10 h-14 shadow-lg hover:shadow-xl transition-all">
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
