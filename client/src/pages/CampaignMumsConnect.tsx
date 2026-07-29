import { motion, useScroll, useTransform } from "framer-motion";
import { SEO } from "@/components/SEO";
import {
  Users,
  GraduationCap,
  Heart,
  Building2,
  Coffee,
  HeartHandshake,
  Mail,
  Share2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Instagram,
} from "lucide-react";
import { useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImg from "@assets/stock_images/diverse_women_leader_219f444c.jpg";
import communityImg from "@assets/stock_images/diverse_women_leader_bd7d2b40.jpg";
import sessionImg from "@assets/stock_images/diverse_women_leader_2547681e.jpg";
import gatheringImg from "@assets/stock_images/diverse_women_leader_dbb7506e.jpg";

// Each section animates in independently when it enters the viewport
const fadeUp = {
  initial: { opacity: 0, y: 5 },
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-30px" } as const,
  transition: { duration: 0.4, ease: "easeOut" },
};

const heroStats = [
  {
    icon: Users,
    figure: "9",
    label: "mothers welcomed at the first session",
    gradient: "from-[#E6A697] to-[#d48f83]",
  },
  {
    icon: GraduationCap,
    figure: "2",
    label: "participants enrolled in college courses",
    gradient: "from-[#457B9D] to-[#365F7A]",
  },
  {
    icon: Heart,
    figure: "1yr+",
    label: "one mum hadn't left the house for herself",
    gradient: "from-[#d98bb8] to-[#c97ba8]",
  },
];

const campaignCovers = [
  "Therapeutic wellbeing sessions",
  "Peer-led coffee mornings",
  "Self-care & creative activities",
  "Signposting to wider services",
];

const keyHighlights = [
  {
    icon: Users,
    label: "9 mothers",
    detail: "welcomed at the very first Mums Connect session at Midlands College of Commerce",
    gradient: "from-[#457B9D] to-[#365F7A]",
  },
  {
    icon: GraduationCap,
    label: "2 enrolled",
    detail: "participants went on to enrol in college courses following conversations at the session",
    gradient: "from-[#0F7B8A] to-[#0A5A66]",
  },
  {
    icon: Heart,
    label: "Over 1 year",
    detail: "one mother shared it was the first time in over a year she had done something for herself",
    gradient: "from-[#E6A697] to-[#d48f83]",
  },
  {
    icon: Building2,
    label: "Growing",
    detail: "developing partnerships with Family Hubs, community organisations, and local partners across Birmingham",
    gradient: "from-[#E07C50] to-[#D4694A]",
  },
];

const goals = [
  "Reduce loneliness and isolation amongst mothers in the local community.",
  "Improve the wellbeing of local mothers through therapeutic activities and peer support.",
  "Create regular coffee mornings and accessible peer-led gatherings.",
  "Provide safe, culturally inclusive spaces where every mother feels welcomed.",
  "Signpost mothers to wider support, local services, and further opportunities when needed.",
];

const impactPoints = [
  "Mothers leave sessions with renewed confidence, meaningful connections, and a stronger sense of self",
  "Participants are signposted to education, family support, and wider community resources",
  "Regular coffee mornings reduce isolation and build lasting peer relationships",
  "A culturally inclusive space where every mother feels safe, welcomed, and valued",
];

export default function CampaignMumsConnect() {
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
      : "https://saathihouse.org/campaigns/mums-connect";

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Mums Connect — Women Leading Change",
        text: "A safe space run by mothers, for mothers. Join Mums Connect in Birmingham.",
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
        title="Mums Connect — Campaign"
        description="A safe and welcoming space run by mothers, for mothers. Mums Connect improves the wellbeing of local mothers through therapeutic activities and meaningful social connections."
        path="/campaigns/mums-connect"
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
            alt="Nine mothers standing together, holding hands"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse 70% 65% at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.20) 55%, rgba(0,0,0,0) 100%)" }}
          />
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
                PARTICIPANT CAMPAIGN · MUMS CONNECT
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-3 leading-tight drop-shadow-sm">
                Mums Connect
              </h1>
              <p className="text-lg sm:text-xl text-white/80 font-medium mb-8 leading-relaxed">
                A Safe Space. Run by Mothers, for Mothers.
              </p>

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

            {/* ══ LEFT sticky ══ */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">

                {/* This campaign covers */}
                <Card className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">This Campaign Covers</p>
                  <div className="space-y-3">
                    {[
                      "from-[#457B9D] to-[#365F7A]",
                      "from-[#0F7B8A] to-[#0A5A66]",
                      "from-[#E6A697] to-[#d48f83]",
                      "from-[#E07C50] to-[#D4694A]",
                    ].map((gradient, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className={`w-7 h-7 rounded-full bg-gradient-to-br ${gradient} text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5 tabular-nums shadow-sm`}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs text-slate-700 leading-snug font-medium pt-1">{campaignCovers[i]}</span>
                      </div>
                    ))}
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
            <main className="space-y-10 min-w-0">

              {/* About */}
              <motion.div {...fadeUp}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                  About This Campaign
                </h2>
                <div className="w-16 h-1 bg-accent rounded mb-5" />
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                  Mums Connect is a safe and welcoming space built by mothers, for mothers. Born from a recognition that maternal loneliness and isolation are too often overlooked, this initiative creates regular opportunities for local mothers to come together — to share, to breathe, and to be heard.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  Through therapeutic activities, honest conversation, and peer-led support, Mums Connect helps mothers prioritise their own wellbeing — many for the first time in years. Sessions are designed to be culturally inclusive, accessible, and centred on what mothers actually need: genuine connection, practical signposting, and the simple reminder that they matter too.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  As Mums Connect continues to grow, we are actively developing collaborations with Family Hubs, community organisations, and local partners across Birmingham to expand opportunities for mothers to connect, learn, and thrive.
                </p>
              </motion.div>

              {/* Community image */}
              <motion.div {...fadeUp}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img src={communityImg} alt="Mothers laughing and connecting together" className="w-full h-auto block" loading="lazy" />
                </div>
                <p className="text-sm text-slate-500 font-medium mt-2.5 text-center">
                  Genuine connection — the kind that reminds you you're not alone.
                </p>
              </motion.div>

              {/* Quote */}
              <motion.div
                {...fadeUp}
                className="relative py-8 px-6 sm:px-8 rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                <div className="absolute -top-3 left-6 text-7xl font-serif text-accent/20 leading-none select-none">"</div>
                <p className="text-lg sm:text-xl italic text-slate-700 leading-relaxed font-light relative z-10 mt-2">
                  It was the first time she had left the house to do something for herself in over a year after having twins — emphasising just how important it is to create safe spaces for maternal wellbeing.
                </p>
                <p className="mt-4 text-sm font-semibold text-primary">— Shared at the first Mums Connect session</p>
              </motion.div>

              {/* Goals */}
              <motion.div {...fadeUp}>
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

              {/* Session image */}
              <motion.div {...fadeUp}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img src={sessionImg} alt="Mothers participating in a creative wellbeing session" className="w-full h-auto block" loading="lazy" />
                </div>
                <p className="text-sm text-slate-500 font-medium mt-2.5 text-center">
                  Creative activities and honest conversations form the heart of every Mums Connect session.
                </p>
              </motion.div>

              {/* Why This Matters */}
              <motion.div {...fadeUp}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-3">
                  Why This Matters
                </h2>
                <div className="w-16 h-1 bg-accent rounded mb-5" />
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                  Maternal loneliness and isolation are widely under-recognised. Many mothers — particularly in the early years of parenthood — feel cut off from social connection, unsure where to turn, and unable to carve out time for their own wellbeing. The impact of this isolation extends beyond the individual, affecting family resilience, mental health, and children's overall development.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  The first Mums Connect session demonstrated just how powerful creating that space can be. With{" "}
                  <strong className="text-slate-900">9 mothers</strong> attending, meaningful conversations sparked real change —{" "}
                  <strong className="text-slate-900">two participants went on to enrol in college courses</strong>, and one mother shared that it was the first time in over a year she had left the house to do something for herself.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  Feedback was overwhelmingly positive, with participants expressing a desire for longer sessions, more hands-on creative activities, and physical wellbeing activities — all of which will shape the future development of Mums Connect.
                </p>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg mt-4">
                  These aren't small moments. They're the beginning of something transformative.
                </p>
              </motion.div>

              {/* Gathering image */}
              <motion.div {...fadeUp}>
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img src={gatheringImg} alt="Mothers engaged in a Mums Connect community session" className="w-full h-auto block" loading="lazy" />
                </div>
                <p className="text-sm text-slate-500 font-medium mt-2.5 text-center">
                  Every session is a reminder that maternal wellbeing matters — and that no one should have to navigate it alone.
                </p>
              </motion.div>

              {/* Impact card */}
              <motion.div {...fadeUp}>
                <Card className="p-6 sm:p-8 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-secondary/15 to-transparent rounded-bl-full" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Impact</p>
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-5">What Mums Connect achieves</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {impactPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-[#365F7A] rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                        <p className="text-sm text-slate-600 leading-snug pt-1">{point}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* CTA */}
              <motion.div {...fadeUp}>
                <Card className="p-6 sm:p-8 rounded-2xl border border-slate-100 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-accent/15 to-transparent rounded-bl-full" />
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mb-2">
                    Know a mum who needs this?
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                    Share Mums Connect with someone who could benefit. Every mother deserves a space that's just for her.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={handleShare}
                      className="rounded-full px-6 h-11 font-semibold bg-[#E87722] hover:bg-[#d06b1a] text-white shadow-lg shadow-[#E87722]/25 border-0"
                    >
                      <Share2 className="mr-2 h-4 w-4" />
                      Share This Campaign
                    </Button>
                    <Link href="/join">
                      <Button className="rounded-full px-6 h-11 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20">
                        Join the Programme
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>

              {/* Mobile sidebars */}
              <div className="lg:hidden space-y-4 pt-4 border-t border-slate-100">
                <Card className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-[#E85A7E] to-[#D64D6F] rounded-lg text-white shadow-sm">
                      <Mail className="h-4 w-4" />
                    </div>
                    <h3 className="font-display font-bold text-slate-900">Contact</h3>
                  </div>
                  <a href="mailto:mums.connect2026@gmail.com" className="flex items-center gap-2 text-sm text-primary font-medium mb-2">
                    <Mail className="h-3.5 w-3.5" /> mums.connect2026@gmail.com
                  </a>
                  <a href="https://instagram.com/mums.connect.bhm" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary font-medium">
                    <Instagram className="h-3.5 w-3.5" /> @mums.connect.bhm
                  </a>
                </Card>
                <Button onClick={handleShare} className="w-full rounded-full h-11 font-semibold bg-[#E87722] hover:bg-[#d06b1a] text-white shadow-lg shadow-[#E87722]/25">
                  <Share2 className="h-4 w-4 mr-2" />{copied ? "Link copied!" : "Share this campaign"}
                </Button>
                <Link href="/campaigns" className="block">
                  <Button className="w-full rounded-full h-11 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20">
                    <ArrowLeft className="h-4 w-4 mr-2" />All Campaigns
                  </Button>
                </Link>
              </div>
            </main>

            {/* ══ RIGHT sticky ══ */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">

                <Card className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-[#E85A7E] to-[#D64D6F] rounded-lg text-white shadow-sm">
                      <Mail className="h-4 w-4" />
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base">Contact</h3>
                  </div>
                  <a href="mailto:mums.connect2026@gmail.com" className="flex items-center gap-2 text-sm text-primary hover:text-primary/70 transition-colors font-medium break-all mb-2">
                    <Mail className="h-3.5 w-3.5 flex-shrink-0" />mums.connect2026@gmail.com
                  </a>
                  <a href="https://instagram.com/mums.connect.bhm" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary hover:text-primary/70 transition-colors font-medium">
                    <Instagram className="h-3.5 w-3.5 flex-shrink-0" />@mums.connect.bhm
                  </a>
                </Card>

                <Button
                  onClick={handleShare}
                  className="w-full rounded-full h-11 font-semibold bg-[#E87722] hover:bg-[#d06b1a] text-white shadow-lg shadow-[#E87722]/25 border-0"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  {copied ? "Link copied!" : "Share this campaign"}
                </Button>

                <Link href="/campaigns" className="block">
                  <Button className="w-full rounded-full h-11 font-semibold bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20">
                    <ArrowLeft className="h-4 w-4 mr-2" />All Campaigns
                  </Button>
                </Link>

              </div>
            </aside>

          </div>
        </div>
      </section>
    </div>
  );
}
