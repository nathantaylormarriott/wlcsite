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
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Heart,
} from "lucide-react";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImg from "@assets/sen_hero_v4.jpg";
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

// Hero stats — same icon + gradient treatment as keyHighlights
const heroStats = [
  {
    icon: Users,
    figure: "1.7M",
    label: "pupils with SEN in England",
    gradient: "from-[#E07C50] to-[#D4694A]",
  },
  {
    icon: TrendingUp,
    figure: "75%",
    label: "supported without an EHCP",
    gradient: "from-[#0F7B8A] to-[#0A5A66]",
  },
  {
    icon: BookOpen,
    figure: "3",
    label: "support types in workshops",
    gradient: "from-[#457B9D] to-[#365F7A]",
  },
];

const campaignCovers = [
  { icon: GraduationCap, label: "EHCPs & Education, Health and Care Plans", gradient: "from-[#457B9D] to-[#365F7A]" },
  { icon: BookOpen, label: "SSPPs (School Support Planning)", gradient: "from-[#0F7B8A] to-[#0A5A66]" },
  { icon: Heart, label: "School-based pastoral support", gradient: "from-[#E6A697] to-[#d48f83]" },
  { icon: Users, label: "Local organisations & services", gradient: "from-[#E07C50] to-[#D4694A]" },
];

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
    gradient: "from-[#E6A697] to-[#d48f83]",
  },
];

const impactPoints = [
  { icon: CheckCircle2, text: "Parents leave workshops understanding the full range of SEN support options" },
  { icon: CheckCircle2, text: "Families can confidently ask for EHCPs, SSPPs, and school-based support" },
  { icon: CheckCircle2, text: "Parents are connected to local organisations and pastoral services" },
  { icon: CheckCircle2, text: "Children start school with the right support already in place" },
];

const goals = [
  "Educate parents about SEN support — EHCPs, SSPPs, school-based provisions, and more.",
  "Signpost parents to the right services and local organisations.",
  "Empower parents to advocate for their children from the start of their education journey.",
];

export default function CampaignSEN() {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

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

      {/* ── Parallax hero ── */}
      <section
        ref={heroRef}
        style={{ position: "relative" }}
        className="h-[68vh] min-h-[480px] overflow-hidden"
      >
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
        >
          <img
            src={heroImg}
            alt="Diverse parents and children outside a school"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/5" />
        </motion.div>

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-accent text-white text-xs font-bold mb-4 tracking-wider">
                PARTICIPANT CAMPAIGN · NAZIA SHABIR
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-3 leading-tight drop-shadow-sm">
                SEN Support for Parents
              </h1>
              <p className="text-lg sm:text-xl text-white/80 font-medium mb-8 leading-relaxed">
                Know Your Rights. Empower Your Child.
              </p>

              {/* Stats — same icon+gradient design as key highlights */}
              <div className="flex flex-wrap justify-center gap-3">
                {heroStats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut", delay: 0.25 + i * 0.07 }}
                      className="bg-white rounded-2xl px-4 py-3 shadow-md border border-slate-100 flex items-center gap-3 text-left min-w-[160px]"
                    >
                      <div className={`w-9 h-9 bg-gradient-to-br ${s.gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="text-xl font-black text-slate-900 leading-none">{s.figure}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 leading-tight max-w-[110px]">{s.label}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Three-column body ── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.2fr_1fr] gap-8 xl:gap-12">

            {/* ══ LEFT sticky: This Campaign Covers → Key Highlights ══ */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">

                {/* This campaign covers — same card treatment */}
                <Card className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">This Campaign Covers</p>
                  <div className="space-y-3">
                    {campaignCovers.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-8 h-8 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}>
                            <Icon className="h-3.5 w-3.5 text-white" />
                          </div>
                          <span className="text-xs text-slate-700 leading-snug font-medium">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {/* Key Highlights */}
                <Card className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-secondary/20 to-transparent rounded-bl-full" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Key Highlights</p>
                  <div className="space-y-4">
                    {keyHighlights.map((h, i) => {
                      const Icon = h.icon;
                      return (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`w-8 h-8 bg-gradient-to-br ${h.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}>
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

              </div>
            </aside>

            {/* ══ CENTRE: main content ══ */}
            <motion.main
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="space-y-10 min-w-0"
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

              {/* Family image */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={familyImg}
                    alt="Family navigating SEN support questions"
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <p className="text-sm text-slate-500 font-medium mt-2.5 text-center">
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

              {/* Children image */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={childrenImg}
                    alt="Children with SEN benefit enormously from early, targeted support"
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <p className="text-sm text-slate-500 font-medium mt-2.5 text-center">
                  With the right support from the start, SEN children can truly thrive.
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

              {/* Workshop image */}
              <motion.div variants={itemVariants}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src={workshopImg}
                    alt="Parents attending a SEN support workshop, learning about their options"
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
                <p className="text-sm text-slate-500 font-medium mt-2.5 text-center">
                  Workshops walk parents through their options, from EHCPs to school-based pastoral support.
                </p>
              </motion.div>

              {/* Impact card — at the bottom of the main column */}
              <motion.div variants={itemVariants}>
                <Card className="p-6 sm:p-8 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Impact</p>
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-5">
                    What this campaign achieves
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {impactPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-[#365F7A] rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                        <p className="text-sm text-slate-600 leading-snug pt-1">{point.text}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Mobile sidebars */}
              <div className="lg:hidden space-y-5 pt-4 border-t border-slate-100">
                <Card className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-[#E85A7E] to-[#D64D6F] rounded-lg text-white shadow-sm">
                      <Mail className="h-4 w-4" />
                    </div>
                    <h3 className="font-display font-bold text-slate-900">Contact</h3>
                  </div>
                  <p className="text-slate-500 text-sm mb-2">Campaign lead: <strong className="text-slate-900">Nazia Shabir</strong></p>
                  <a href="mailto:Nazy_25@hotmail.co.uk" className="flex items-center gap-2 text-sm text-primary font-medium">
                    <Mail className="h-3.5 w-3.5" /> Nazy_25@hotmail.co.uk
                  </a>
                </Card>
                <Button
                  onClick={handleShare}
                  className="w-full rounded-full h-11 font-semibold bg-[#E87722] hover:bg-[#d06b1a] text-white shadow-lg shadow-[#E87722]/25"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  {copied ? "Link copied!" : "Share this campaign"}
                </Button>
                <Link href="/campaigns" className="block">
                  <Button
                    variant="outline"
                    className="w-full rounded-full h-11 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border-white shadow-lg shadow-[#d98bb8]/20"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    All Campaigns
                  </Button>
                </Link>
              </div>
            </motion.main>

            {/* ══ RIGHT sticky: Contact + Buttons ══ */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">

                {/* Contact card */}
                <Card className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-[#E85A7E] to-[#D64D6F] rounded-lg text-white shadow-sm">
                      <Mail className="h-4 w-4" />
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base">Contact</h3>
                  </div>
                  <p className="text-slate-500 text-sm mb-1">Campaign lead</p>
                  <p className="font-semibold text-slate-900 mb-3 text-sm">Nazia Shabir</p>
                  <a
                    href="mailto:Nazy_25@hotmail.co.uk"
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/70 transition-colors font-medium break-all"
                  >
                    <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                    Nazy_25@hotmail.co.uk
                  </a>
                </Card>

                {/* Share — orange, rounded-full like Portal Login */}
                <Button
                  onClick={handleShare}
                  className="w-full rounded-full h-11 font-semibold bg-[#E87722] hover:bg-[#d06b1a] text-white shadow-lg shadow-[#E87722]/25 border-0"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  {copied ? "Link copied!" : "Share this campaign"}
                </Button>

                {/* All campaigns — pink gradient, rounded-full */}
                <Link href="/campaigns" className="block">
                  <Button
                    className="w-full rounded-full h-11 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    All Campaigns
                  </Button>
                </Link>

              </div>
            </aside>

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
                className="rounded-full px-8 h-12 sm:h-14 text-base bg-[#E87722] hover:bg-[#d06b1a] text-white shadow-lg shadow-[#E87722]/25 border-0"
              >
                <Share2 className="mr-2 h-4 w-4" />
                Share This Campaign
              </Button>
              <Link href="/join">
                <Button
                  size="lg"
                  className="rounded-full px-8 h-12 sm:h-14 text-base bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20"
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
