import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPattern from "@assets/heroimage_1766254383074.webp";
import senHero from "@assets/sen-hero_1785286641594.webp";

// Placeholder mesh gradient used in place of photography for Mums Connect (for now)
const mumsConnectMesh =
  "radial-gradient(at 15% 20%, #9B7EDE 0, transparent 55%), radial-gradient(at 85% 15%, #E87722 0, transparent 55%), radial-gradient(at 20% 85%, #d98bb8 0, transparent 55%), radial-gradient(at 85% 85%, #7C5CBF 0, transparent 55%), #f3ecfb";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const campaigns = [
  {
    slug: "sen-support",
    title: "SEN Support for Parents",
    subtitle: "Know Your Rights. Empower Your Child.",
    description:
      "Helping parents navigate the SEN system — from EHCPs to school support plans — so every child gets the start they deserve.",
    tags: ["Education", "SEND", "Advocacy"],
    icon: BookOpen,
    lead: "Nazia Shabir",
    active: true,
    image: senHero,
    imageAlt: "Diverse parents and children outside a school",
    gradient: "from-[#E07C50] to-[#D4694A]",
  },
  {
    slug: "mums-connect",
    title: "Mums Connect",
    subtitle: "A Safe Space. Run by Mothers, for Mothers.",
    description:
      "Improving the wellbeing of local mothers through therapeutic activities, peer-led coffee mornings, and meaningful social connection.",
    tags: ["Wellbeing", "Community", "Maternal Health"],
    icon: Users,
    lead: null,
    active: true,
    image: null,
    imageAlt: null,
    mesh: mumsConnectMesh,
    gradient: "from-[#E6A697] to-[#d48f83]",
  },
  {
    slug: null,
    title: "Coming Soon",
    subtitle: "More campaigns launching soon.",
    description:
      "Our participants are developing powerful advocacy campaigns across a range of community issues. Watch this space.",
    tags: [],
    icon: Users,
    lead: null,
    active: false,
    image: null,
    imageAlt: null,
    gradient: "from-slate-300 to-slate-400",
  },
];

export default function Campaigns() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pt-20">
      <SEO
        title="Campaigns"
        description="Discover the advocacy campaigns created by Women Leading Change participants — tackling real issues in their communities."
        path="/campaigns"
      />

      {/* Hero — matches Home/Mission pattern */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-slate-50">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-[0.18]"
          style={{ backgroundImage: `url(${heroPattern})` }}
        />
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-secondary rounded-full blur-3xl opacity-25" />
          <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-primary rounded-full blur-3xl opacity-15" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span
              className="inline-block py-2 px-5 rounded-full bg-accent text-white text-xs sm:text-sm font-bold mb-4 sm:mb-6 tracking-wider"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.15)" }}
            >
              PARTICIPANT CAMPAIGNS
            </span>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 mb-6 leading-tight"
              style={{ textShadow: "0 2px 8px rgba(255,255,255,0.6)" }}
            >
              Change Starts Here
            </h1>
            <p
              className="text-lg sm:text-xl text-slate-700 max-w-2xl mx-auto font-medium leading-relaxed"
              style={{ textShadow: "0 1px 6px rgba(255,255,255,0.5)" }}
            >
              Every participant designs and delivers a real advocacy campaign. These are their stories — built from lived experience, shaped by knowledge, and aimed at lasting impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Campaign Cards */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mb-10 sm:mb-14"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 mb-3">
              Active Campaigns
            </h2>
            <div className="w-16 h-1 bg-accent rounded mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          >
            {campaigns.map((campaign, i) => (
              <motion.div key={i} variants={itemVariants} className="h-full">
                {campaign.active && campaign.slug ? (
                  <Link href={`/campaigns/${campaign.slug}`} className="block h-full">
                    <CampaignCard campaign={campaign} />
                  </Link>
                ) : (
                  <CampaignCard campaign={campaign} />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA — matches Mission page bottom CTA style */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-4">
              Want to run your own campaign?
            </h2>
            <p className="text-slate-600 mb-8 text-base sm:text-lg">
              Participants in our programme design and lead real advocacy projects with support from our team and facilitators.
            </p>
            <Link href="/join">
              <Button
                size="lg"
                className="rounded-full px-8 h-12 sm:h-14 text-base bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white shadow-lg shadow-[#d98bb8]/20"
              >
                Join the Programme
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function CampaignCard({ campaign }: { campaign: (typeof campaigns)[number] }) {
  const Icon = campaign.icon;

  return (
    <div
      className={`h-full rounded-2xl border border-slate-100 bg-white overflow-hidden flex flex-col transition-all duration-300 ${
        campaign.active
          ? "shadow-md hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
          : "shadow-sm opacity-60"
      }`}
    >
      {/* Image panel */}
      <div className="relative w-full h-56 sm:h-64 flex-shrink-0 overflow-hidden">
        {campaign.image ? (
          <>
            <img
              src={campaign.image}
              alt={campaign.imageAlt ?? ""}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Gradient overlay — bottom fade into white for seamless content merge */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
          </>
        ) : campaign.mesh ? (
          <div className="w-full h-full" style={{ background: campaign.mesh }} />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${campaign.gradient} flex items-center justify-center`}>
            <Icon className="h-16 w-16 text-white/30" />
          </div>
        )}

        {/* Active badge — top left over image */}
        {campaign.active && (
          <span className="absolute top-3 left-3 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-primary shadow-sm">
            Active
          </span>
        )}

      </div>

      {/* Content panel */}
      <div className="flex flex-col flex-grow p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-widest text-accent mb-1.5">
          {campaign.subtitle}
        </p>
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mb-2 leading-snug">
          {campaign.title}
        </h2>
        <p className="text-slate-500 leading-relaxed text-sm flex-grow">
          {campaign.description}
        </p>

        {campaign.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {campaign.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-secondary/20 text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          {campaign.lead ? (
            <p className="text-xs text-slate-400 font-medium">
              Campaign lead: <span className="text-slate-600 font-semibold">{campaign.lead}</span>
            </p>
          ) : (
            <span />
          )}
          {campaign.active && (
            <div className="flex items-center gap-1.5 text-primary font-semibold text-sm">
              Read campaign
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
