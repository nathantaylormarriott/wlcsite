import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/components/SEO";
import { X, ChevronLeft, ChevronRight, ExternalLink, Users } from "lucide-react";
import { siteConfig } from "@shared/siteConfig";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import galleryImg1 from "@assets/stock_images/diverse_women_leader_219f444c.jpg";
import galleryImg2 from "@assets/stock_images/diverse_women_leader_dbb7506e.jpg";
import galleryImg3 from "@assets/stock_images/diverse_women_leader_bdd5a90e.jpg";
import galleryImg4 from "@assets/stock_images/diverse_women_leader_2547681e.jpg";
import galleryImg5 from "@assets/stock_images/diverse_women_leader_c56a7f6f.jpg";
import galleryImg6 from "@assets/stock_images/diverse_women_leader_bd7d2b40.jpg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const galleryImages = [
  { id: 1, src: galleryImg1, alt: "Women in leadership workshop" },
  { id: 2, src: galleryImg2, alt: "Community empowerment session" },
  { id: 3, src: galleryImg3, alt: "Team collaboration meeting" },
  { id: 4, src: galleryImg4, alt: "Leadership training programme" },
  { id: 5, src: galleryImg5, alt: "Networking event" },
  { id: 6, src: galleryImg6, alt: "Graduation celebration" },
];

const programmeTeam = [
  { name: "Tiffany Joseph", role: "Programme Manager" },
  { name: "Rita Semedo", role: "Programme Lead" },
  { name: "Talina Sultana", role: "Programme Officer" },
];

const monthlyUpdates = [
  {
    month: "Month 1",
    title: "Confidence-Building and Public Speaking",
    body: "Participants worked with Emb Hashmi (award-winning journalist and TEDx speaker) on storytelling for impact, and Fateha Begum (drama coach) on confidence and presence in public speaking.",
  },
  {
    month: "Month 2",
    title: "Leadership styles and Leading in Action panel",
    body: "Participants explored leadership styles, emotional intelligence, and conflict resolution. The month closed with a Leading in Action panel featuring six leaders from Birmingham.",
  },
  {
    month: "Month 3",
    title: "Political Literacy and Local Democracy",
    body: "A visit to Birmingham Council House, meetings with local councillors, and a mock council session helped participants practise debate and public speaking.",
  },
  {
    month: "Month 4",
    title: "Understanding Our Rights, Inspiring Change",
    body: "Sessions on the Equality Act, safeguarding, and inclusive leadership, plus a visit to the Houses of Parliament and a Q&A with Ayoub Khan MP.",
  },
];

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
        title="2026 Cohort Alumni"
        description="Highlights from the Women Leading Change 2026 cohort: programme team, monthly updates, and evaluation. 2026 participants keep portal access to their work."
        path="/alumni"
      />
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="py-12 sm:py-16 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-12 sm:mb-16">
            <span className="inline-block py-2 px-5 rounded-full bg-accent text-white text-xs sm:text-sm font-bold mb-4 tracking-wider">
              2026 COHORT
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
              Women Leading Change 2026
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
              The 2026 cohort was a 25-week leadership and empowerment programme supporting women to build confidence,
              strengthen their voices, and lead change in their communities. The programme launched on 8 January 2026 at
              Birmingham Repertory Theatre. Participants from the 2026 cohort keep their logins and access to past work
              in the participant portal.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6 mb-16">
            <Card className="p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm">
              <h2 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Programme team
              </h2>
              <ul className="space-y-3">
                {programmeTeam.map((person) => (
                  <li key={person.name} className="flex justify-between gap-4 text-sm sm:text-base">
                    <span className="font-semibold text-slate-900">{person.name}</span>
                    <span className="text-slate-500">{person.role}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600 mt-6">
                Launch guest speaker: Salma Yaqoob, former MP, shared reflections on leadership, resilience, and driving change.
              </p>
            </Card>
            <Card className="p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm bg-gradient-to-br from-[#457B9D]/5 to-white">
              <h2 className="text-xl font-display font-bold text-slate-900 mb-3">Evaluation and mission</h2>
              <p className="text-slate-600 text-sm sm:text-base mb-4">
                Women Leading Change is proudly funded by Comic Relief. Read more about our values on the mission page.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/mission">
                  <Button variant="outline" className="rounded-full w-full sm:w-auto">
                    Our mission
                  </Button>
                </Link>
                <a
                  href={siteConfig.alumni2026.evaluationReportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex"
                >
                  <Button className="rounded-full w-full sm:w-auto bg-[#457B9D] hover:bg-[#3a6a89] text-white">
                    WLC 2026 evaluation report
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-6 sm:mb-8 text-center">
              Monthly programme updates
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {monthlyUpdates.map((item) => (
                <Card key={item.month} className="p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-sm h-full">
                  <p className="text-xs font-bold text-primary uppercase tracking-wide mb-1">{item.month}</p>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-6 sm:mb-8 text-center">
              Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-16 sm:mb-20">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
                  onClick={() => openLightbox(index)}
                  data-testid={`gallery-image-${image.id}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-xs sm:text-sm font-medium">{image.alt}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="mt-16 sm:mt-20 text-center"
          >
            <Card className="inline-block p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/10 border border-primary/10">
              <p className="text-slate-600 text-sm sm:text-base mb-4">
                Interested in the January 2027 cohort?
              </p>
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
        </div>
      </motion.section>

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
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              data-testid="button-prev-image"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
            
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              data-testid="button-next-image"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
              {selectedImage + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
