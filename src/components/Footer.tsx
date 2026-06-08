import { Phone, Mail, MapPin, ShieldCheck, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import logoImg from "@/assets/logo-ce.png";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-secondary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 py-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <img src={logoImg} alt="Choice Elevators Logo" className="h-12 w-auto" />
              <div>
                <span className="font-heading font-bold text-secondary-foreground text-lg">CHOICE</span>
                <span className="text-primary font-body text-xs tracking-[0.2em] block">ELEVATORS</span>
              </div>
            </div>
            <p className="text-secondary-foreground/60 text-sm leading-relaxed font-body mb-5">
              Elevating Your Experience. Leading the industry in providing innovative, safe, and efficient elevator solutions across Maharashtra.
            </p>
            {/* Certifications */}
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 bg-secondary-foreground/5 border border-secondary-foreground/10 text-secondary-foreground/70 text-xs font-body px-3 py-1.5 rounded-full">
                <BadgeCheck size={12} className="text-primary" /> ISO 9001 Certified
              </span>
              <span className="inline-flex items-center gap-1.5 bg-secondary-foreground/5 border border-secondary-foreground/10 text-secondary-foreground/70 text-xs font-body px-3 py-1.5 rounded-full">
                <ShieldCheck size={12} className="text-primary" /> Safety Compliance
              </span>
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-heading font-bold text-secondary-foreground mb-4">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {["Home", "Services", "Products", "Projects", "About Us", "Contact"].map((link) => (
                <a
                  key={link}
                  href={link === "Contact" ? "/contact" : `#${link.toLowerCase().replace(" ", "")}`}
                  className="text-secondary-foreground/60 text-sm hover:text-primary transition-colors font-body"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact + Service Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-heading font-bold text-secondary-foreground mb-4">Contact</h4>
            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-3">
                <Phone className="text-primary flex-shrink-0" size={16} />
                <div>
                  <a href="tel:+917888121200" className="text-secondary-foreground/70 text-sm hover:text-primary transition-colors block font-body">+91 78881 21200</a>
                  <a href="tel:+917798777207" className="text-secondary-foreground/70 text-sm hover:text-primary transition-colors block font-body">+91 77987 77207</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-primary flex-shrink-0" size={16} />
                <a href="mailto:info@choiceelevators.com" className="text-secondary-foreground/70 text-sm hover:text-primary transition-colors font-body">info@choiceelevators.com</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-primary flex-shrink-0 mt-0.5" size={16} />
                <span className="text-secondary-foreground/70 text-sm font-body">Mumbai & Pune, Maharashtra, India</span>
              </div>
            </div>
            <h5 className="font-heading font-semibold text-secondary-foreground text-sm mb-2">Service Areas</h5>
            <div className="flex flex-wrap gap-2">
              {["Mumbai", "Pune", "Thane", "Navi Mumbai"].map((area) => (
                <span key={area} className="bg-secondary-foreground/5 border border-secondary-foreground/10 text-secondary-foreground/60 text-xs font-body px-2.5 py-1 rounded-full">
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 24/7 Hotline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-heading font-bold text-secondary-foreground mb-4">24/7 Emergency Hotline</h4>
            <p className="text-secondary-foreground/60 text-sm mb-4 font-body">
              Contact us for emergencies or to rescue trapped persons.
            </p>
            <a
              href="tel:+917888121200"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors font-body"
            >
              <Phone size={16} />
              Call Now
            </a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-secondary-foreground/10 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-foreground/50 text-sm font-body">
            © 2026 Choice Elevators. All rights reserved.
          </p>
          <p className="text-secondary-foreground/40 text-xs font-body">
            Serving Mumbai, Pune, Thane & Navi Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
