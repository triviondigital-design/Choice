import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section id="contact" className="py-24 bg-navy-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground mb-6">
            Any Questions?
          </h2>
          <p className="text-secondary-foreground/70 mb-4 text-lg">
            Contact us for more information about installation, maintenance, modernization, or AMC plans.
          </p>
          <p className="text-secondary-foreground/60 mb-10 text-sm">
            Have feedback about our service in your building? Send us a message and we will get back to you quickly.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="tel:+917888121200"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-teal-light transition-colors inline-flex items-center gap-2"
            >
              <Phone size={18} />
              +91 78881 21200
            </a>
            <a
              href="mailto:info@choiceelevators.com"
              className="border-2 border-secondary-foreground/30 text-secondary-foreground px-8 py-4 rounded-full font-semibold hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
            >
              <Mail size={18} />
              Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
