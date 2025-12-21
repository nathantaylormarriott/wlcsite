import { motion } from "framer-motion";
import { Check, Zap, Users, Mic, Heart, Scale, Sparkles, Brain } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroQuoteBg from "@assets/hero_1766277002019.webp";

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

      {/* Quote Section with Background Image */}
      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroQuoteBg})` }}
        />
        <div className="absolute inset-0 bg-primary/80 z-0"></div>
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
