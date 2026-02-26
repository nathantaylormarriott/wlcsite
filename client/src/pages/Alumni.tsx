import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/components/SEO";
import { X, Quote, ChevronLeft, ChevronRight } from "lucide-react";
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
  hidden: { opacity: 0, y: 20 },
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

const testimonials = [
  {
    id: 1,
    name: "Fatima Ahmed",
    cohort: "Cohort 2024",
    quote: "The Women Leading Change programme transformed my perspective on leadership. I found my voice and the confidence to advocate for my community.",
    role: "Community Organiser"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    cohort: "Cohort 2023",
    quote: "Through this programme, I discovered that leadership isn't about having all the answers - it's about empowering others to find their own.",
    role: "Local Councillor Candidate"
  },
  {
    id: 3,
    name: "Priya Patel",
    cohort: "Cohort 2024",
    quote: "The connections I made here have become my support network. We continue to uplift each other long after the programme ended.",
    role: "Youth Worker"
  },
  {
    id: 4,
    name: "Amina Hassan",
    cohort: "Cohort 2023",
    quote: "I went from being afraid to speak in public to leading community meetings. This programme gave me the tools to make real change.",
    role: "Advocacy Lead"
  },
];

export default function Alumni() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-slate-50 via-white to-secondary/10">
      <SEO
        title="Alumni Stories"
        description="Hear from women who have completed the Women Leading Change programme. Real stories of transformation, confidence building, and community leadership impact."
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
              ALUMNI NETWORK
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
              Our Community of Leaders
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Celebrating the journeys and achievements of Women Leading Change alumni
            </p>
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

          <motion.div variants={itemVariants}>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-6 sm:mb-8 text-center">
              Voices of Change
            </h2>
            
            <div className="relative max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-white border border-slate-100 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 sm:w-48 h-32 sm:h-48 bg-gradient-to-br from-accent/10 to-transparent rounded-bl-full"></div>
                    <div className="absolute bottom-0 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-tr from-primary/10 to-transparent rounded-tr-full"></div>
                    
                    <div className="relative z-10">
                      <div className="flex justify-center mb-6">
                        <div className="p-3 sm:p-4 bg-gradient-to-br from-[#d98bb8] to-[#e7a3b8] rounded-full shadow-lg">
                          <Quote className="h-6 sm:h-8 w-6 sm:w-8 text-white" />
                        </div>
                      </div>
                      
                      <blockquote className="text-lg sm:text-xl md:text-2xl text-slate-700 text-center mb-6 sm:mb-8 leading-relaxed font-medium italic">
                        "{testimonials[currentTestimonial].quote}"
                      </blockquote>
                      
                      <div className="text-center">
                        <p className="font-display font-bold text-slate-900 text-lg sm:text-xl">
                          {testimonials[currentTestimonial].name}
                        </p>
                        <p className="text-[#457B9D] font-medium text-sm sm:text-base">
                          {testimonials[currentTestimonial].role}
                        </p>
                        <p className="text-slate-400 text-xs sm:text-sm mt-1">
                          {testimonials[currentTestimonial].cohort}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center items-center gap-4 mt-6 sm:mt-8">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={prevTestimonial}
                  className="rounded-full border-slate-200 hover:border-primary hover:bg-primary/5"
                  data-testid="button-prev-testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                        index === currentTestimonial 
                          ? "bg-[#d98bb8] w-6 sm:w-8" 
                          : "bg-slate-300 hover:bg-slate-400"
                      }`}
                      data-testid={`testimonial-dot-${index}`}
                    />
                  ))}
                </div>
                
                <Button
                  size="icon"
                  variant="outline"
                  onClick={nextTestimonial}
                  className="rounded-full border-slate-200 hover:border-primary hover:bg-primary/5"
                  data-testid="button-next-testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="mt-16 sm:mt-20 text-center"
          >
            <Card className="inline-block p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/10 border border-primary/10">
              <p className="text-slate-600 text-sm sm:text-base mb-4">
                Want to join our alumni network?
              </p>
              <Button 
                className="bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white rounded-full px-6 sm:px-8"
                data-testid="button-join-alumni"
              >
                Connect With Us
              </Button>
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
