import { motion } from "framer-motion";
import { Shield, Lock, Eye, Fingerprint, Bell, Camera, AlertTriangle, Info } from "lucide-react";

const securityFeatures = [
  { icon: Shield, title: "Multi-Layer Safety Systems", desc: "Multiple redundant safety mechanisms including overspeed governors, buffers, and emergency brakes.", stat: "100%", statLabel: "Safety Record" },
  { icon: Lock, title: "Access Control Integration", desc: "Advanced card-reader and biometric access systems to restrict unauthorized floor access.", stat: "24/7", statLabel: "Monitoring" },
  { icon: Eye, title: "Real-Time Monitoring", desc: "IoT-enabled sensors for continuous performance tracking, predictive maintenance, and instant fault alerts.", stat: "99.9%", statLabel: "Uptime" },
  { icon: Fingerprint, title: "Emergency Auto-Rescue", desc: "Automatic rescue device (ARD) safely moves the elevator to the nearest floor during power failure.", stat: "< 30s", statLabel: "Response Time" },
  { icon: Bell, title: "Fire & Seismic Protection", desc: "Fire-rated doors, smoke detectors, and seismic sensors that trigger immediate safety protocols.", stat: "500+", statLabel: "Installations" },
  { icon: Camera, title: "CCTV & Intercom Systems", desc: "Built-in camera and two-way communication for passenger safety and building security integration.", stat: "ISO", statLabel: "Certified" },
];

const SecuritySection = () => {
  return (
    <section className="py-24 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 150 }}
            className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase mb-4"
          >
            <Shield size={16} />
            Safety & Security
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground mb-4">
            Your Safety is Our <span className="text-primary">Top Priority</span>
          </h2>
          <p className="text-secondary-foreground/60 max-w-2xl mx-auto font-body">
            Every Choice Elevator is engineered with world-class safety standards and cutting-edge security technology.
          </p>
        </motion.div>

        {/* Zero Accidents Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: "spring" }}
          whileHover={{ scale: 1.02 }}
          className="max-w-4xl mx-auto mb-16 bg-gradient-to-r from-primary/20 to-primary/5 border-2 border-primary/30 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden glow-border"
        >
          <div className="absolute top-4 right-4 opacity-10">
            <AlertTriangle size={120} className="text-primary" />
          </div>
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6"
            >
              <Shield size={40} className="text-primary" />
            </motion.div>
            <motion.h3
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring" }}
              className="text-5xl md:text-7xl font-heading font-black text-primary mb-2"
            >
              ZERO
            </motion.h3>
            <p className="text-2xl md:text-3xl font-heading font-bold text-secondary-foreground mb-4">Accidents Reported</p>
            <p className="text-secondary-foreground/60 font-body max-w-xl mx-auto">
              Since our inception, we maintain an impeccable safety record with zero accidents across all 500+ installations.
            </p>
          </div>
        </motion.div>

        {/* Features available note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-6 flex items-center gap-2 justify-center"
        >
          <Info size={14} className="text-primary" />
          <p className="text-secondary-foreground/50 text-sm font-body italic">
            Features available as per requirement — not all features are standard/default.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {securityFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, rotateY: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, type: "spring" }}
              whileHover={{ y: -10, scale: 1.03, transition: { duration: 0.3 } }}
              className="group bg-secondary-foreground/5 backdrop-blur-sm border-2 border-secondary-foreground/10 rounded-xl p-8 hover:border-primary/40 transition-all duration-300 glow-border-hover"
            >
              <div className="flex items-start justify-between mb-5">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors"
                >
                  <feature.icon className="text-primary" size={26} strokeWidth={1.5} />
                </motion.div>
                <div className="text-right">
                  <span className="text-2xl font-heading font-bold text-primary block leading-none">{feature.stat}</span>
                  <span className="text-xs text-secondary-foreground/50 font-body">{feature.statLabel}</span>
                </div>
              </div>
              <h4 className="font-heading font-bold text-secondary-foreground text-lg mb-2">{feature.title}</h4>
              <p className="text-secondary-foreground/60 text-sm leading-relaxed font-body">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 text-center"
        >
          {[
            { num: "100%", label: "Safety Compliance" },
            { num: "0", label: "Accidents Reported" },
            { num: "500+", label: "Secured Buildings" },
            { num: "ISO 9001", label: "Certified" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.15 }}
              className="flex flex-col items-center"
            >
              <span className="text-3xl md:text-4xl font-heading font-bold text-primary">{item.num}</span>
              <span className="text-secondary-foreground/50 text-sm mt-1 font-body">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SecuritySection;
