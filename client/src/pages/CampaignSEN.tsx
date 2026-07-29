import { motion, useScroll, useTransform } from "framer-motion";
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
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImg from "@assets/sen_hero_generated.jpg";
import familyImg from "@assets/sen_family_1785282738522.webp";
import childrenImg from "@assets/sen_children_1785282738521.webp";
import workshopImg from "@assets/sen_workshop_1785282738521.webp";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 5 },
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

const heroStats = [
  { figure: "1.7M", label: "pupils with SEN in England" },
  { figure: "75%", label: "supported without an EHCP" },
  { figure: "3", label: "support types covered in workshops" },
];

export default function CampaignSEN() {
  const [copied, setCopied] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start start", "end start"],
  });

  // Illustration drifts up slightly as hero scrolls away
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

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

      {/* ── Hero: split layout — text left, illustration parallax right ── */}
      <section
        ref={imageRef}
        className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/15 to-accent/10 border-b border-slate-100"
      >
        {/* Soft background blobs */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 right-1/3 w-60 h-60 bg-accent/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[580px] items-center">

            {/* Left — text + stats */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="py-16 sm:py-20 pr-0 lg:pr-12"
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-5">
                <Link href="/campaigns" className="hover:text-primary transition-colors">
                  Campaigns
                </Link>
                <span>/</span>
                <span className="text-slate-700 font-medium">SEN Support for Parents</span>
              </div>

              <span
                className="inline-block py-1.5 px-4 rounded-full bg-accent text-white text-xs font-bold mb-5 tracking-wider"
                style={{ textShadow: "0 1px 4px rgba(0,0,0,0.15)" }}
              >
                PARTICIPANT CAMPAIGN · NAZIA SHABIR
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 mb-4 leading-tight">
                SEN Support<br />for Parents
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed mb-10 max-w-md">
                Know Your Rights. Empower Your Child.
              </p>

              {/* Stats embedded in hero */}
              <div className="grid grid-cols-3 gap-3">
                {heroStats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 + i * 0.08 }}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-4 border border-white shadow-sm text-center"
                  >
                    <div className="text-2xl sm:text-3xl font-black text-primary leading-none">
                      {s.figure}
                    </div>
                    <div className="text-xs text-slate-500 mt-1.5 leading-tight">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right — parallax illustration */}
            <div className="relative hidden lg:block h-full min-h-[580px] overflow-hidden">
              <motion.div
                style={{ y: imageY }}
                className="absolute inset-0 w-full h-[115%] -top-[7.5%]"
              >
                <img
                  src={heroImg}
                  alt="Parents and children at a SEN support workshop"
                  className="w-full h-full object-cover object-center"
                  fetchpriority="high"
                />
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Main content: sticky left sidebar + scrolling right column ── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">

            {/* ── LEFT sticky sidebar ── */}
            <div className="order-last lg:order-first">
              <div className="lg:sticky lg:top-24 space-y-5">

                {/* Contact */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 bg-gradient-to-br from-[#E85A7E] to-[#D64D6F] rounded-xl text-white shadow-sm">
                        <Mail className="h-4 w-4" />
                      </div>
                      <h3 className="font-display font-bold text-slate-900 text-base">Contact</h3>
                    </div>
                    <p className="text-slate-500 text-sm mb-3">Campaign lead</p>
                    <p className="font-semibold text-slate-900 mb-2 text-sm">Nazia Shabir</p>
                    <a
                      href="mailto:Nazy_25@hotmail.co.uk"
                      className="flex items-center gap-2 text-sm text-primary hover:text-primary/70 transition-colors font-medium break-all"
                    >
                      <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                      Nazy_25@hotmail.co.uk
                    </a>
                  </Card>
                </motion.div>

                {/* Share */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                >
                  <Button
                    onClick={handleShare}
                    className="w-full rounded-xl py-5 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    {copied ? "Link copied!" : "Share this campaign"}
                  </Button>
                </motion.div>

                {/* Key highlights */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Card className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                    <h3 className="font-display font-bold text-slate-900 mb-5 text-base">Key Highlights</h3>
                    <div className="space-y-4">
                      {keyHighlights.map((h, i) => {
                        const Icon = h.icon;
                        return (
                          <div key={i} className="flex items-start gap-3">
                            <div className={`w-9 h-9 bg-gradient-to-br ${h.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}>
                              <Icon className="h-3.5 w-3.5 text-white" />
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

                {/* Impact */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.12 }}
                >
                  <Card className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm">
                    <h3 className="font-display font-bold text-slate-900 mb-4 text-base">Impact</h3>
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

                {/* Back */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  <Link
                    href="/campaigns"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5 rotate-180" />
                    All campaigns
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* ── RIGHT: main scrolling content (2/3) ── */}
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

              {/* Family image — in main column, full width, uncropped */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={familyImg}
                    alt="Family navigating SEN support questions"
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  Many families feel lost navigating the SEN system — this campaign is here to help.
                </p>
              </motion.div>

              {/* Quote */}
              <motion.div
                variants={itemVariants}
                className="relative py-8 px-6 sm:px-8 rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                <div className="absolute -top-3 left-6 text-7xl font-serif text-accent/20 leading-none select-none">"</div>
                <p className="text-lg sm:text-xl italic text-slate-700 leading-relaxed font-light relative z-10 mt-2">
                  Many children start education without the right support in place, and lots of families don't know what they can ask for or where to go for help.
                </p>
                <p className="mt-4 text-sm font-semibold text-primary">
                  — Nazia Shabir, Campaign Lead
                </p>
              </motion.div>

              {/* Goals */}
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

              {/* Children image — full width, uncropped */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={childrenImg}
                    alt="SEN children can struggle in school — they need the right support"
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  With understanding, patience and the right support, SEN children can thrive.
                </p>
              </motion.div>

              {/* Why this matters */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                  Why This Matters
                </h2>
                <div className="w-16 h-1 bg-accent rounded mb-5" />
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                  After speaking to parents, I realised that many families don't fully understand what SEN support is available. A lot of parents think an EHCP is the only way their child can receive support — but that's not the case.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  According to the Department for Education, there are over{" "}
                  <strong className="text-slate-900">1.7 million pupils in England</strong> with identified Special Educational Needs. Of these, around 483,000 (5.3%) have an EHCP, while approximately{" "}
                  <strong className="text-slate-900">1.3 million (14.2% of all pupils)</strong> receive SEN Support without an EHCP. This means that nearly{" "}
                  <strong className="text-slate-900">three out of every four children</strong> with identified SEN are supported without an EHCP.
                </p>
                <p className="text-slate-400 text-sm mt-4 italic">
                  Source: Department for Education — Special Educational Needs in England 2024/25
                </p>
              </motion.div>

              {/* Workshop image — full width, uncropped */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={workshopImg}
                    alt="SEN workshop helping parents ask the right questions"
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                  Workshops address the most common parent questions about SEN support.
                </p>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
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
