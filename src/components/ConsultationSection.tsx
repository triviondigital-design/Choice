import { motion } from "framer-motion";
import { Lightbulb, ArrowRight } from "lucide-react";

const ConsultationSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/20 rounded-2xl p-10 md:p-14 text-center relative overflow-hidden"
        >
          <div className="absolute top-6 right-6 opacity-10">
            <Lightbulb size={100} className="text-primary" />
          </div>
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-6"
            >
              <Lightbulb className="text-primary" size={30} />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
              Expert <span className="text-primary">Consultation</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-3 leading-relaxed">
              We recommend the most suitable solution for your needs — not just what you ask for.
            </p>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-sm">
              Our experienced engineers assess your building, usage patterns, and budget to recommend the right elevator system that delivers long-term value and safety.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-sm shadow-lg hover:bg-primary/90 transition-colors"
            >
              Book a Free Consultation
              <ArrowRight size={16} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConsultationSection;
