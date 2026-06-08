import { motion } from "framer-motion";
import { PlusCircle, Wrench, RefreshCw, AlertTriangle, Flame } from "lucide-react";
import servicesBg from "@/assets/services-bg.jpg";

const services = [
  {
    icon: PlusCircle,
    title: "New Elevator Installation",
    desc: "State-of-the-art elevator systems designed for residential and commercial buildings across Mumbai with focus on safety and efficiency.",
    extras: [
      "Fire-Proof Doors — Prevents fire from spreading through elevator shafts",
    ],
  },
  {
    icon: Wrench,
    title: "Elevator Maintenance",
    desc: "12 Months Maintenance – 12 Services. Includes inspection, lubrication, adjustment, oil checks, and technical cleaning.",
    extras: [
      "Unlimited Breakdown Support — 24/7 callback attendance",
    ],
  },
  { icon: RefreshCw, title: "Elevator Modernization", desc: "Upgrade aging elevators with latest technology. We combine high-quality components with your existing system to create a next-generation installation." },
  { icon: AlertTriangle, title: "Elevator Troubleshooting", desc: "Quick diagnostics with advanced tools to identify and replace defective parts rapidly, reducing downtime and saving costs." },
];

const maintenanceSteps = [
  "Inspection of the elevator system with visual inspection, safety and functional checks",
  "Lubrication work and lubricant disposal",
  "Adjustment and readjustment work",
  "Checking and replacing engine/gear oil",
  "Technical cleaning",
  "Changing the traction sheave",
  "Maintenance and inspection of shaft ventilation components",
  "Test equipment (electronic testing system)",
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-24">
      <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${servicesBg})` }} />
      <div className="absolute inset-0 bg-secondary/85" />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-secondary-foreground/60 mb-2 tracking-widest uppercase text-sm">Our Core Services</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary-foreground">Services</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: "spring", stiffness: 120 }}
              whileHover={{ y: -12, scale: 1.05, transition: { duration: 0.3, type: "spring" } }}
              className="bg-secondary-foreground/5 backdrop-blur-sm border-2 border-secondary-foreground/10 rounded-xl p-8 text-center hover:bg-secondary-foreground/10 hover:border-primary/40 transition-all glow-border-hover"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-5"
              >
                <s.icon className="text-primary" size={26} />
              </motion.div>
              <h3 className="font-heading font-bold text-secondary-foreground text-lg mb-3">{s.title}</h3>
              <p className="text-secondary-foreground/70 text-sm mb-3 leading-relaxed">{s.desc}</p>
              {s.extras && s.extras.map((extra, j) => (
                <p key={j} className="text-primary/90 text-xs font-semibold flex items-center gap-1.5 justify-center mt-2">
                  <Flame size={12} /> {extra}
                </p>
              ))}
              <a href="#contact" className="text-primary text-sm font-semibold hover:text-teal-light transition-colors mt-3 inline-block">
                Learn More →
              </a>
            </motion.div>
          ))}
        </div>

        {/* Maintenance Details */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring" }}
          className="max-w-4xl mx-auto bg-secondary-foreground/5 backdrop-blur-sm border-2 border-secondary-foreground/10 rounded-xl p-8 md:p-12 glow-border"
        >
          <h3 className="font-heading font-bold text-secondary-foreground text-2xl mb-2 text-center">
            What's Included in Our Maintenance?
          </h3>
          <p className="text-secondary-foreground/60 text-sm text-center mb-8">
            Comprehensive elevator maintenance tailored to model and year of manufacture
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {maintenanceSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="text-primary font-bold text-sm mt-0.5">{i + 1}.</span>
                <p className="text-secondary-foreground/80 text-sm leading-relaxed">{step}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
