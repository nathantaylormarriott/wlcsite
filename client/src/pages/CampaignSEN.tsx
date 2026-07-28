import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { BookOpen, Users, TrendingUp, Quote, Mail, Share2, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import familyImg from "@assets/sen_family_1785282738522.webp";
import childrenImg from "@assets/sen_children_1785282738521.webp";
import workshopImg from "@assets/sen_workshop_1785282738521.webp";

const ORANGE = "#E87722";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const keyHighlights = [
  {
    icon: TrendingUp,
    label: "1.7 million",
    detail: "pupils in England have identified Special Educational Needs",
  },
  {
    icon: Users,
    label: "1.3 million",
    detail: "children receive SEN support without an EHCP (14.2% of all pupils)",
  },
  {
    icon: BookOpen,
    label: "483,000",
    detail: "children hold an EHCP — just 1 in 4 of those with SEN",
  },
  {
    icon: AlertCircle,
    label: "3 in 4",
    detail: "SEN children are supported without an EHCP — many parents don't know this",
  },
];

const impactPoints = [
  "Parents leave workshops understanding the full range of SEN support options",
  "Families can confidently ask for EHCPs, SSPPs, and school-based support",
  "Parents are connected to local organisations and pastoral services",
  "Children start school with the right support already in place",
];

const quotes = [
  {
    text: "Many children start education without the right support in place, and lots of families don't know what they can ask for or where to go for help.",
    attribution: "Nazia Shabir, Campaign Lead",
  },
];

const snapStats = [
  { figure: "1.7M", label: "pupils with SEN in England" },
  { figure: "75%", label: "supported without an EHCP" },
  { figure: "3", label: "types of support explained in workshops" },
];

export default function CampaignSEN() {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://saathihouse.org/campaigns/sen-support";

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "SEN Support for Parents — Women Leading Change",
        text: "Know your rights. Empower your child. A campaign helping parents navigate SEN support.",
        url: shareUrl,
      });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pt-20">
      <SEO
        title="SEN Support for Parents — Campaign"
        description="A campaign by Nazia Shabir helping parents understand SEN support, EHCPs, and how to advocate for their child from the very start of their education journey."
        path="/campaigns/sen-support"
      />

      {/* Hero */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={familyImg}
            alt="Family navigating SEN support"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full"
              style={{ background: ORANGE, color: "#fff" }}
            >
              Participant Campaign
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6 leading-tight">
              SEN Support for Parents
            </h1>
            <p className="text-xl sm:text-2xl font-light max-w-2xl leading-relaxed" style={{ color: "#FFD6A5" }}>
              Know Your Rights. Empower Your Child.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Snap stats bar */}
      <section className="bg-black py-6 border-b-4" style={{ borderColor: ORANGE }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/20">
            {snapStats.map((s, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-2xl sm:text-3xl font-black text-white" style={{ color: i === 0 ? ORANGE : "#fff" }}>
                  {s.figure}
                </div>
                <div className="text-xs text-white/60 mt-1 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: long-form */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="lg:col-span-2 space-y-10"
            >
              {/* About */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 border-l-4 pl-4" style={{ borderColor: ORANGE }}>
                  About This Campaign
                </h2>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                  My campaign is all about helping parents who feel unsure about what support is available when their child starts school. From speaking to other parents, I've found that many children start education without the right support in place — and lots of families don't know what they can ask for or where to go for help.
                </p>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg mt-4">
                  I want to bridge that gap by running workshops that explain the different types of support available — such as EHCPs and SSPPs — who they're for, and how they can benefit a child. I'll also signpost parents to other services, including support available in schools like pastoral teams, and local organisations that can offer advice.
                </p>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg mt-4">
                  My aim is to help parents feel more informed and confident, so they can make the right decisions and advocate for their child's needs from the very beginning.
                </p>
              </motion.div>

              {/* Image: children */}
              <motion.div variants={itemVariants}>
                <img
                  src={childrenImg}
                  alt="SEN children can struggle in school — they need the right support"
                  className="w-full rounded-2xl object-cover shadow-lg"
                  style={{ maxHeight: "420px" }}
                />
                <p className="text-xs text-slate-400 mt-2 text-center">
                  With understanding, patience, and the right support, SEN children can thrive.
                </p>
              </motion.div>

              {/* Quote */}
              <motion.div
                variants={itemVariants}
                className="rounded-2xl p-8 relative overflow-hidden"
                style={{ background: "#fff7f0", border: `2px solid ${ORANGE}` }}
              >
                <Quote className="h-10 w-10 absolute top-6 right-6 opacity-10" style={{ color: ORANGE }} />
                <p className="text-lg sm:text-xl italic text-slate-800 leading-relaxed font-light">
                  "{quotes[0].text}"
                </p>
                <p className="mt-4 text-sm font-semibold" style={{ color: ORANGE }}>
                  — {quotes[0].attribution}
                </p>
              </motion.div>

              {/* Campaign goals */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 border-l-4 pl-4" style={{ borderColor: ORANGE }}>
                  Campaign Goals
                </h2>
                <ul className="space-y-4">
                  {[
                    "Educate parents about SEN support — EHCPs, SSPPs, school-based provisions, and more.",
                    "Signpost parents to the right services and local organisations.",
                    "Empower parents to advocate for their children from the start of their education journey.",
                  ].map((goal, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: ORANGE }} />
                      <span className="text-slate-700 text-base">{goal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Workshop image */}
              <motion.div variants={itemVariants}>
                <img
                  src={workshopImg}
                  alt="SEN workshop helping parents ask the right questions"
                  className="w-full rounded-2xl object-cover shadow-lg"
                  style={{ maxHeight: "380px" }}
                />
                <p className="text-xs text-slate-400 mt-2 text-center">
                  Workshops address the most common parent questions about SEN support.
                </p>
              </motion.div>

              {/* The evidence */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 border-l-4 pl-4" style={{ borderColor: ORANGE }}>
                  Why This Matters
                </h2>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
                  After speaking to parents, I realised that many families don't fully understand what SEN support is available. A lot of parents think an EHCP is the only way their child can receive support — but that's not the case.
                </p>
                <p className="text-slate-700 leading-relaxed text-base sm:text-lg mt-4">
                  According to the Department for Education, there are over <strong>1.7 million pupils in England</strong> with identified Special Educational Needs. Of these, around 483,000 (5.3%) have an EHCP, while approximately <strong>1.3 million (14.2% of all pupils)</strong> receive SEN Support without an EHCP. This means that nearly <strong>three out of every four children</strong> with identified SEN are supported without an EHCP.
                </p>
                <p className="text-slate-600 text-sm mt-4 italic">
                  Source: Department for Education — Special Educational Needs in England 2024/25
                </p>
              </motion.div>
            </motion.div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Key highlights */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border-2 p-6"
                style={{ borderColor: ORANGE, background: "#fff7f0" }}
              >
                <h3 className="font-bold text-slate-900 mb-5 text-lg">Key Highlights</h3>
                <div className="space-y-5">
                  {keyHighlights.map((h, i) => {
                    const Icon = h.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: ORANGE }}
                        >
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-black text-slate-900 leading-none">{h.label}</div>
                          <div className="text-xs text-slate-600 mt-0.5 leading-snug">{h.detail}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Impact points */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-bold text-slate-900 mb-5 text-lg">Impact</h3>
                <ul className="space-y-3">
                  {impactPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-1 h-2 w-2 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Contact */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="rounded-2xl bg-black text-white p-6"
              >
                <h3 className="font-bold mb-4 text-lg">Contact</h3>
                <p className="text-white/70 text-sm mb-4">Get in touch with the campaign lead directly.</p>
                <div className="space-y-3">
                  <div className="font-semibold">Nazia Shabir</div>
                  <a
                    href="mailto:Nazy_25@hotmail.co.uk"
                    className="flex items-center gap-2 text-sm transition-opacity hover:opacity-80"
                    style={{ color: ORANGE }}
                  >
                    <Mail className="h-4 w-4" />
                    Nazy_25@hotmail.co.uk
                  </a>
                </div>
              </motion.div>

              {/* Share */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <button
                  onClick={handleShare}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white transition-opacity hover:opacity-90"
                  style={{ background: ORANGE }}
                >
                  <Share2 className="h-5 w-5" />
                  {copied ? "Link copied!" : "Share this campaign"}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
