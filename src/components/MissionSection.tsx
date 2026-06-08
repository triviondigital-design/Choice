import { motion } from "framer-motion";
import { ShieldCheck, Star, Users, Download } from "lucide-react";
import missionTechnician from "@/assets/mission-technician.png";

const values = [
  { icon: ShieldCheck, label: "Safety" },
  { icon: Star, label: "Quality" },
  { icon: Users, label: "Satisfaction" },
];

const MissionSection = () => {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Image with badge ON the image */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.03, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="image-frame-gold relative overflow-hidden rounded-2xl"
            >
              <img
                src={missionTechnician}
                alt="Elevator technician at work"
                className="w-full h-[450px] md:h-[600px] object-cover"
              />
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 150 }}
                className="absolute bottom-6 left-6 bg-primary text-primary-foreground rounded-xl px-5 py-4 shadow-lg glow-border"
              >
                <span className="text-3xl font-heading font-bold block">15+</span>
                <span className="text-xs font-body tracking-wider uppercase">Years Experience</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col"
          >
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-body font-semibold text-sm tracking-[0.2em] uppercase mb-4"
            >
              About Us
            </motion.span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-secondary leading-tight mb-6">
              Our Story &{" "}
              <motion.span
                initial={{ backgroundSize: "0% 3px" }}
                whileInView={{ backgroundSize: "100% 3px" }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-primary"
                style={{ backgroundImage: "linear-gradient(hsl(var(--teal)), hsl(var(--teal)))", backgroundRepeat: "no-repeat", backgroundPosition: "0 100%" }}
              >
                Commitment
              </motion.span>
            </h2>

            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              Choice Elevators has been a trusted name in the elevator industry for over 15 years. Based in Mumbai and Pune, we specialize in designing, installing, and maintaining world-class elevator systems for residential, commercial, and industrial buildings across Maharashtra.
            </p>

            <div className="border-l-4 border-primary pl-6 mb-8">
              <p className="text-muted-foreground font-body leading-relaxed">
                Our team of Dubai MNC trained engineers brings international expertise to every project, ensuring safety, reliability, and innovation in every installation.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="/docs/Choice_Profile_MUMBAI.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                <Download size={16} />
                Download Brochure
              </a>
            </div>

            <div className="flex gap-8 md:gap-12">
              {values.map((v, i) => (
                <motion.div
                  key={v.label}
                  initial={{ opacity: 0, y: 30, scale: 0.5 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.15, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.15, y: -5 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-full border-2 border-primary/30 flex items-center justify-center hover:bg-primary/10 transition-colors glow-border-hover">
                    <v.icon className="text-primary" size={24} strokeWidth={1.5} />
                  </div>
                  <span className="font-body font-semibold text-foreground text-sm">{v.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
