import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import {
  BookOpen,
  Users,
  TrendingUp,
  AlertCircle,
  Mail,
  Share2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import familyImg from "@assets/sen_family_1785282738522.webp";
import childrenImg from "@assets/sen_children_1785282738521.webp";
import workshopImg from "@assets/sen_workshop_1785282738521.webp";
import heroPattern from "@assets/heroimage_1766254383074.webp";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const keyHighlights = [
  {
    icon: TrendingUp,
    label: "1.7 million",
    detail: "pupils in England with identified Special Educational Needs",
    gradient: "from-[#E07C50] to-[#D4694A]",
  },
  {
    icon: Users,
    label: "1.3 million",
    detail: "children receive SEN support without an EHCP (14.2% of all pupils)",
    gradient: "from-[#0F7B8A] to-[#0A5A66]",
  },
  {
    icon: BookOpen,
    label: "483,000",
    detail: "children hold an EHCP — just 1 in 4 of those with SEN",
    gradient: "from-[#457B9D] to-[#365F7A]",
  },
  {
    icon: AlertCircle,
    label: "3 in 4",
    detail: "SEN children are supported without an EHCP — many parents don't know this",
    gradient: "from-[#F5B5B5] to-[#E8A0A0]",
  },
];

const impactPoints = [
  "Parents leave workshops understanding the full range of SEN support options",
  "Families can confidently ask for EHCPs, SSPPs, and school-based support",
  "Parents are connected to local organisations and pastoral services",
  "Children start school with the right support already in place",
];

const goals = [
  "Educate parents about SEN support — EHCPs, SSPPs, school-based provisions, and more.",
  "Signpost parents to the right services and local organisations.",
  "Empower parents to advocate for their children from the start of their education journey.",
];

export default function CampaignSEN() {
  const [copied, setCopied] = useState(false);
  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "https://saathihouse.org/campaigns/sen-support";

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
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      <SEO
        title="SEN Support for Parents — Campaign"
        description="A campaign by Nazia Shabir helping parents understand SEN support, EHCPs, and how to advocate for their child from the very start of their education journey."
        path="/campaigns/sen-support"
      />

      {/* Hero — matches Mission page hero style */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/15 to-accent/10">
        <div className="absolute inset-0 z-0 opacity-15">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroPattern})` }}
          />
        </div>
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-secondary rounded-full blur-3xl opacity-20" />
          <div className="absolute bottom-0 left-1/3 w-56 sm:w-80 h-56 sm:h-80 bg-primary rounded-full blur-3xl opacity-10" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
              <Link href="/campaigns" className="hover:text-primary transition-colors">
                Campaigns
              </Link>
              <span>/</span>
              <span className="text-slate-700 font-medium">SEN Support for Parents</span>
            </div>

            <span
              className="inline-block py-2 px-5 rounded-full bg-accent text-white text-xs sm:text-sm font-bold mb-5 tracking-wider"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.15)" }}
            >
              PARTICIPANT CAMPAIGN · NAZIA SHABIR
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 mb-5 leading-tight">
              SEN Support for Parents
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-slate-700 font-medium leading-relaxed max-w-2xl">
              Know Your Rights. Empower Your Child.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats bar — white, clean, matches site card pattern */}
      <section className="bg-white border-b border-slate-100 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-slate-100">
            {[
              { figure: "1.7M", label: "pupils with SEN in England" },
              { figure: "75%", label: "supported without an EHCP" },
              { figure: "3", label: "types of support covered in workshops" },
            ].map((s, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-2xl sm:text-3xl font-black text-primary">{s.figure}</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">

            {/* Left: long-form content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="lg:col-span-2 space-y-10"
            >
              {/* About */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                  About This Campaign
                </h2>
                <div className="w-16 h-1 bg-accent rounded mb-5" />
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                  My campaign is all about helping parents who feel unsure about what support is available when their child starts school. From speaking to other parents, I've found that many children start education without the right support in place — and lots of families don't know what they can ask for or where to go for help.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  I want to bridge that gap by running workshops that explain the different types of support available — such as EHCPs and SSPPs — who they're for, and how they can benefit a child. I'll also signpost parents to other services, including support available in schools like pastoral teams, and local organisations that can offer advice.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  My aim is to help parents feel more informed and confident, so they can make the right decisions and advocate for their child's needs from the very beginning.
                </p>
              </motion.div>

              {/* Image — children */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={childrenImg}
                    alt="SEN children can struggle in school — they need the right support"
                    className="w-full object-cover"
                    style={{ maxHeight: "420px" }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  With understanding, patience, and the right support, SEN children can thrive.
                </p>
              </motion.div>

              {/* Quote — matches Mission page quote style */}
              <motion.div
                variants={itemVariants}
                className="relative py-8 px-6 sm:px-8 rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                <div className="absolute -top-3 left-6 text-7xl font-serif text-accent/20 leading-none select-none">
                  "
                </div>
                <p className="text-lg sm:text-xl italic text-slate-700 leading-relaxed font-light relative z-10 mt-2">
                  Many children start education without the right support in place, and lots of families don't know what they can ask for or where to go for help.
                </p>
                <p className="mt-4 text-sm font-semibold text-primary">
                  — Nazia Shabir, Campaign Lead
                </p>
              </motion.div>

              {/* Campaign goals */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                  Campaign Goals
                </h2>
                <div className="w-16 h-1 bg-accent rounded mb-5" />
                <ul className="space-y-4">
                  {goals.map((goal, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-base">{goal}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Workshop image */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={workshopImg}
                    alt="SEN workshop helping parents ask the right questions"
                    className="w-full object-cover"
                    style={{ maxHeight: "380px" }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  Workshops address the most common parent questions about SEN support.
                </p>
              </motion.div>

              {/* Evidence */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                  Why This Matters
                </h2>
                <div className="w-16 h-1 bg-accent rounded mb-5" />
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                  After speaking to parents, I realised that many families don't fully understand what SEN support is available. A lot of parents think an EHCP is the only way their child can receive support — but that's not the case.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  According to the Department for Education, there are over <strong className="text-slate-900">1.7 million pupils in England</strong> with identified Special Educational Needs. Of these, around 483,000 (5.3%) have an EHCP, while approximately <strong className="text-slate-900">1.3 million (14.2% of all pupils)</strong> receive SEN Support without an EHCP. This means that nearly <strong className="text-slate-900">three out of every four children</strong> with identified SEN are supported without an EHCP.
                </p>
                <p className="text-slate-400 text-sm mt-4 italic">
                  Source: Department for Education — Special Educational Needs in England 2024/25
                </p>
              </motion.div>
            </motion.div>

            {/* Right sidebar */}
            <div className="space-y-5">

              {/* Key highlights — matches site card pattern */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                  <h3 className="font-display font-bold text-slate-900 mb-5 text-lg">Key Highlights</h3>
                  <div className="space-y-5">
                    {keyHighlights.map((h, i) => {
                      const Icon = h.icon;
                      return (
                        <div key={i} className="flex items-start gap-3">
                          <div
                            className={`w-10 h-10 bg-gradient-to-br ${h.gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}
                          >
                            <Icon className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm leading-snug">{h.label}</div>
                            <div className="text-xs text-slate-500 mt-0.5 leading-snug">{h.detail}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>

              {/* Impact points */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                <Card className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
                  <h3 className="font-display font-bold text-slate-900 mb-4 text-lg">Impact</h3>
                  <ul className="space-y-3">
                    {impactPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>

              {/* Family image in sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm"
              >
                <img
                  src={familyImg}
                  alt="Family navigating SEN support questions"
                  className="w-full object-cover"
                  style={{ maxHeight: "220px" }}
                />
              </motion.div>

              {/* Contact — matches footer/slate-900 dark card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                <Card className="p-6 rounded-2xl bg-slate-900 border-slate-900 text-white shadow-sm">
                  <h3 className="font-display font-bold mb-1 text-lg">Contact</h3>
                  <p className="text-slate-400 text-sm mb-4">Get in touch with the campaign lead.</p>
                  <div className="space-y-3">
                    <p className="font-semibold text-white">Nazia Shabir</p>
                    <a
                      href="mailto:Nazy_25@hotmail.co.uk"
                      className="flex items-center gap-2 text-sm text-secondary hover:text-white transition-colors"
                    >
                      <Mail className="h-4 w-4 flex-shrink-0" />
                      Nazy_25@hotmail.co.uk
                    </a>
                  </div>
                </Card>
              </motion.div>

              {/* Share */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <Button
                  onClick={handleShare}
                  className="w-full rounded-xl py-5 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  {copied ? "Link copied!" : "Share this campaign"}
                </Button>
              </motion.div>

              {/* Back link */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Link
                  href="/campaigns"
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors"
                >
                  <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                  All campaigns
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — matches site pattern */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-4">
              Know a parent who needs this?
            </h2>
            <p className="text-slate-600 mb-8 text-base sm:text-lg">
              Share this campaign with families navigating the SEN system. Every parent deserves to know what support their child is entitled to.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={handleShare}
                size="lg"
                className="rounded-full px-8 h-12 sm:h-14 text-base bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20"
              >
                <Share2 className="mr-2 h-4 w-4" />
                Share This Campaign
              </Button>
              <Link href="/join">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 h-12 sm:h-14 text-base border-primary text-primary hover:bg-primary/5"
                >
                  Join the Programme
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
