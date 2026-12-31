import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/components/SEO";
import { X, ChevronLeft, ChevronRight, ExternalLink, Download } from "lucide-react";
import { alumni2026Content, WLC_2026_EVALUATION_REPORT_PATH } from "@shared/alumni2026Content";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const { galleryImages } = alumni2026Content;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Alumni() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-secondary/10">
      <SEO
        title="Women Leading Change 2026"
        description="Women Leading Change 2026 cohort: about the programme, team, monthly updates, gallery, and evaluation report."
        path="/alumni"
      />

      <motion.div initial="hidden" animate="visible" variants={containerVariants} className="pb-20">
        {/* Hero */}
        <motion.section variants={itemVariants} className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
            <div className="text-center mb-8">
              <span className="inline-block py-2 px-5 rounded-full bg-accent text-white text-xs sm:text-sm font-bold mb-4 tracking-wider">
                WLC 2026
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                Women Leading Change
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                {alumni2026Content.intro}
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100">
              <img
                src={alumni2026Content.heroImage}
                alt="Women Leading Change 2026 cohort"
                className="w-full h-auto object-cover max-h-[480px]"
              />
            </div>
          </div>
        </motion.section>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0C468F] text-center mt-14 mb-6 px-4">
          About the Programme
        </h2>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed">
          {alumni2026Content.about.paragraphs.map((paragraph) => (
            <motion.p key={paragraph.slice(0, 40)} variants={itemVariants}>
              {paragraph}
            </motion.p>
          ))}
          <motion.ul variants={itemVariants} className="list-disc pl-6 space-y-2">
            {alumni2026Content.about.focusAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </motion.ul>
          <motion.p variants={itemVariants}>{alumni2026Content.about.closing}</motion.p>
        </section>

        {/* Programme team */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-display font-bold text-[#0C468F] mb-8"
          >
            Programme Team
          </motion.h2>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <motion.div variants={itemVariants} className="space-y-6">
              <img
                src={alumni2026Content.programmeTeam.bannerImage}
                alt="Women Leading Change programme team"
                className="w-full rounded-2xl shadow-md border border-slate-100"
              />
              <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                {alumni2026Content.programmeTeam.portraits.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-6">
              {alumni2026Content.programmeTeam.members.map((person) => (
                <div key={person.name} className="border-b border-slate-200 pb-4 last:border-0">
                  <p className="text-lg font-semibold text-[#0C468F]">{person.name}</p>
                  <p className="text-slate-500">{person.role}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Launch guest speaker */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-display font-bold text-[#EA82C6] mb-6"
          >
            Launch Guest Speaker
          </motion.h2>
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-8 items-center">
            <img
              src={alumni2026Content.launchGuestSpeaker.image}
              alt="Launch guest speaker"
              className="w-full rounded-2xl shadow-md border border-slate-100"
            />
            <div className="space-y-4">
              <div>
                <p className="text-xl font-semibold text-[#EA82C6]">
                  {alumni2026Content.launchGuestSpeaker.name}
                </p>
                <p className="text-slate-500">{alumni2026Content.launchGuestSpeaker.role}</p>
              </div>
              {alumni2026Content.launchGuestSpeaker.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Monthly updates */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-display font-bold text-slate-800 text-center mb-10 tracking-tight"
          >
            Monthly Programme Updates
          </motion.h2>
          <div className="space-y-12">
            {alumni2026Content.monthlyUpdates.map((item) => (
              <motion.article
                key={item.month}
                variants={itemVariants}
                className="grid md:grid-cols-2 gap-6 items-start"
              >
                <img
                  src={item.image}
                  alt={`${item.month} programme update`}
                  className="w-full rounded-2xl shadow-md border border-slate-100 object-cover"
                />
                <Card className="p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm h-full">
                  <p className="text-sm font-bold text-primary uppercase tracking-wide mb-1">{item.month}</p>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">{item.title}</h3>
                  {item.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)} className="text-slate-700 leading-relaxed mb-3">
                      {p}
                    </p>
                  ))}
                  {"bullets" in item && item.bullets && (
                    <ul className="list-disc pl-5 space-y-2 text-slate-700 mb-3">
                      {item.bullets.map((b) => (
                        <li key={b.slice(0, 30)}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {"closing" in item && item.closing && (
                    <p className="text-slate-700 leading-relaxed">{item.closing}</p>
                  )}
                </Card>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Learn more / Comic Relief / Evaluation */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
          <motion.h2 variants={itemVariants} className="text-2xl font-display font-bold text-slate-900 mb-4">
            {alumni2026Content.learnMore.heading}
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-700 mb-6">
            {alumni2026Content.learnMore.body}
          </motion.p>
          <motion.div variants={itemVariants} className="mb-10">
            <Link href={alumni2026Content.learnMore.missionHref}>
              <Button variant="outline" className="rounded-full">
                Our mission
              </Button>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm"
          >
            <img
              src={alumni2026Content.comicRelief.logo}
              alt="Comic Relief"
              className="h-20 w-auto object-contain"
            />
            <p className="text-slate-700 italic text-sm sm:text-base text-left max-w-xl">
              {alumni2026Content.comicRelief.text}
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <a
              href={WLC_2026_EVALUATION_REPORT_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button className="rounded-full bg-[#457B9D] hover:bg-[#3a6a89] text-white px-8">
                <Download className="mr-2 h-4 w-4" />
                {alumni2026Content.evaluationReportLabel}
                <ExternalLink className="ml-2 h-4 w-4 opacity-80" />
              </Button>
            </a>
          </motion.div>
        </section>

        {/* Gallery */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-8 text-center"
          >
            Gallery
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {galleryImages.map((image, index) => (
              <motion.button
                key={`${image.alt}-${index}`}
                type="button"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group shadow-lg text-left"
                onClick={() => openLightbox(index)}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>
        </section>

        <motion.div variants={itemVariants} className="mt-16 text-center px-4">
          <Card className="inline-block p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/10 border border-primary/10">
            <p className="text-slate-600 text-sm sm:text-base mb-4">Interested in the January 2027 cohort?</p>
            <Link href="/register-interest">
              <Button
                className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white rounded-full px-6 sm:px-8"
                data-testid="button-join-alumni"
              >
                Register your interest
              </Button>
            </Link>
          </Card>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/95 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-4 right-4 text-white hover:bg-white/10 z-50"
              onClick={closeLightbox}
              data-testid="button-close-lightbox"
            >
              <X className="h-6 w-6" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              data-testid="button-prev-image"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              data-testid="button-next-image"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}