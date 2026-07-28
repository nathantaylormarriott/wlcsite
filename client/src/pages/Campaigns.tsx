import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "wouter";
import { ArrowRight, Users, BookOpen } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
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
    accentColor: "#E87722",
    textColor: "#000000",
    bgColor: "#fff7f0",
    borderColor: "#E87722",
    active: true,
  },
  {
    slug: null,
    title: "Coming Soon",
    subtitle: "More campaigns launching soon.",
    description:
      "Our participants are developing powerful advocacy campaigns across a range of community issues. Watch this space.",
    tags: [],
    icon: Users,
    accentColor: "#9CA3AF",
    textColor: "#6B7280",
    bgColor: "#F9FAFB",
    borderColor: "#E5E7EB",
    active: false,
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

      {/* Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: "#E87722" }} />
          <div className="absolute bottom-0 left-1/3 w-60 h-60 rounded-full blur-3xl opacity-10" style={{ background: "#000" }} />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
              style={{ color: "#E87722", background: "#fff3e8", border: "1px solid #E87722" }}
            >
              Participant Campaigns
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 mb-6 tracking-tight">
              Change Starts Here
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
              Every participant in our programme designs and delivers a real advocacy campaign. These are their stories — built from lived experience, shaped by knowledge, and aimed at lasting impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Campaign Cards */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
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
    </div>
  );
}

function CampaignCard({ campaign }: { campaign: typeof campaigns[number] }) {
  const Icon = campaign.icon;
  return (
    <div
      className={`h-full rounded-2xl border-2 p-8 flex flex-col transition-all duration-300 ${
        campaign.active
          ? "hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          : "opacity-70"
      }`}
      style={{
        background: campaign.bgColor,
        borderColor: campaign.borderColor,
      }}
    >
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: campaign.accentColor }}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>
        {campaign.active && (
          <span
            className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
            style={{ background: campaign.accentColor, color: "#fff" }}
          >
            Active
          </span>
        )}
      </div>

      <div className="flex-grow">
        <p
          className="text-xs font-bold uppercase tracking-widest mb-2"
          style={{ color: campaign.accentColor }}
        >
          {campaign.subtitle}
        </p>
        <h2
          className="text-2xl sm:text-3xl font-bold mb-4"
          style={{ color: campaign.textColor }}
        >
          {campaign.title}
        </h2>
        <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
          {campaign.description}
        </p>
      </div>

      {campaign.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-6">
          {campaign.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-3 py-1 rounded-full border"
              style={{ borderColor: campaign.accentColor, color: campaign.accentColor, background: "#fff" }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {campaign.active && (
        <div className="mt-6 flex items-center gap-2 font-semibold text-sm" style={{ color: campaign.accentColor }}>
          Read campaign <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}
