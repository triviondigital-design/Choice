import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Building2, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import heroBg1 from "@/assets/elevator-traction.jpg";
import heroBg2 from "@/assets/elevator-mrl.jpg";
import heroBg3 from "@/assets/elevator-hydraulic.jpg";

const heroImages = [heroBg1, heroBg2, heroBg3];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImages[currentImage]})` }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-secondary/70" />

      <div className="relative z-10 container mx-auto px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="max-w-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black text-primary-foreground leading-[1.05] mb-6 tracking-tight font-heading"
          >
            Elevating Your{" "}
            <br />
            <motion.span
              initial={{ opacity: 0, x: -50, skewX: -10 }}
              animate={{ opacity: 1, x: 0, skewX: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-gradient italic font-black font-heading"
            >
              Experience
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-base md:text-lg text-primary-foreground/80 mb-6 max-w-xl leading-relaxed font-body"
          >
            Innovative, safe, and efficient elevator solutions for residential and commercial spaces. We blend cutting-edge technology with uncompromised safety standards.
          </motion.p>

          {/* Trust Line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="flex flex-wrap items-center gap-4 md:gap-6 mb-10"
          >
            <span className="inline-flex items-center gap-1.5 text-primary text-sm font-body font-semibold">
              <MapPin size={14} /> Serving Mumbai & Pune
            </span>
            <span className="inline-flex items-center gap-1.5 text-primary text-sm font-body font-semibold">
              <Building2 size={14} /> 500+ Installations
            </span>
            <span className="inline-flex items-center gap-1.5 text-primary text-sm font-body font-semibold">
              <Clock size={14} /> 15+ Years Experience
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px hsl(187 100% 38% / 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-body font-semibold hover:bg-primary/90 transition-colors text-base"
            >
              Get a Free Quote <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground/90 px-8 py-4 rounded-full font-body font-semibold hover:border-primary hover:text-primary transition-colors backdrop-blur-sm text-base"
            >
              Explore Services
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === currentImage ? "bg-primary w-8" : "bg-primary-foreground/40"
            }`}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-primary-foreground/60"
      >
        <span className="text-xs tracking-[0.3em] uppercase font-body">Scroll Down</span>
        <ChevronDown className="animate-bounce-down" size={20} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
