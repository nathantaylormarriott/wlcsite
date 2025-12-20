import { motion } from "framer-motion";
import { Check, Heart, Lightbulb, Globe, Star } from "lucide-react";

export default function Mission() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="container px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6">
              Mission & <span className="text-primary">Vision</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our guiding principles that drive every decision, program, and partnership we forge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
            <div className="grid md:grid-cols-5 h-full">
              <div className="md:col-span-2 bg-primary p-10 flex flex-col justify-center text-white relative overflow-hidden">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl" />
                
                <h2 className="text-3xl font-display font-bold mb-4 relative z-10">Our Mission</h2>
                <div className="w-12 h-1 bg-accent mb-6 relative z-10" />
                <p className="text-primary-foreground/90 relative z-10">
                  To equip women with the tools, confidence, and community they need to redefine leadership on their own terms.
                </p>
              </div>
              
              <div className="md:col-span-3 p-10 flex flex-col justify-center">
                <ul className="space-y-6">
                  {[
                    "Empower women through education and mentorship",
                    "Foster a global network of support",
                    "Challenge systemic barriers to female leadership",
                    "Celebrate diverse leadership styles",
                    "Create sustainable change in communities"
                  ].map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start"
                    >
                      <span className="bg-secondary/20 p-1 rounded-full mr-4 mt-1 flex-shrink-0">
                        <Check className="w-4 h-4 text-primary-foreground/80 dark:text-primary" />
                      </span>
                      <span className="text-slate-700 text-lg">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Grid */}
      <section className="py-20 bg-white">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A world where leadership is inclusive, empathetic, and effective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: "Empowerment", 
                icon: <Lightbulb className="w-8 h-8 text-accent" />,
                desc: "Unlocking potential through knowledge and belief in self.",
                bg: "bg-orange-50 border-orange-100"
              },
              { 
                title: "Sisterhood", 
                icon: <Heart className="w-8 h-8 text-rose-500" />,
                desc: "Building bonds that transcend borders and backgrounds.",
                bg: "bg-rose-50 border-rose-100"
              },
              { 
                title: "Impact", 
                icon: <Globe className="w-8 h-8 text-primary" />,
                desc: "Creating tangible positive change in society.",
                bg: "bg-blue-50 border-blue-100"
              },
              { 
                title: "Excellence", 
                icon: <Star className="w-8 h-8 text-yellow-500" />,
                desc: "Striving for the highest standards in all we do.",
                bg: "bg-yellow-50 border-yellow-100"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`p-8 rounded-2xl border ${item.bg} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="mb-6 bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
