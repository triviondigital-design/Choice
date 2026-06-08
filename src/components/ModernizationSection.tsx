import { motion } from "framer-motion";
import { AlertCircle, Settings, Zap, RotateCcw, ArrowUpCircle } from "lucide-react";

const modernizationPoints = [
  { icon: Settings, title: "Suitable for elevators older than 10 years", desc: "Aging systems need upgrades to meet current safety and performance standards." },
  { icon: Zap, title: "Electrical upgrades", desc: "Replace outdated wiring, controllers, and drive systems with modern energy-efficient components." },
  { icon: RotateCcw, title: "Manual to automatic conversion", desc: "Convert manual door elevators to fully automatic operation for better safety and convenience." },
  { icon: ArrowUpCircle, title: "Upgrade outdated systems", desc: "Modernize old elevator systems to increase capacity, comfort, and compliance with current standards." },
];

const warningSignsList = [
  "Do your tenants have to wait long for the elevator to arrive?",
  "Does your elevator need frequent repairs and service calls?",
  "Is your elevator door noisy or does it make jerky starts and stops?",
  "Is the elevator levelling properly?",
  "Is your system over 10 years old?",
];

const ModernizationSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-body font-semibold text-sm tracking-[0.2em] uppercase mb-4 block">
            Modernization
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Extend Your Elevator Lifespan
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We leverage our extensive know-how to efficiently combine high-quality components with your existing system to create a next-generation installation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {modernizationPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex gap-4 p-6 bg-muted rounded-xl border border-border hover:border-primary/30 transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <point.icon className="text-primary" size={22} />
              </div>
              <div>
                <h4 className="font-heading font-bold text-secondary text-base mb-1">{point.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{point.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Warning Signs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-muted rounded-xl border border-border p-8 md:p-10 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <AlertCircle className="text-primary" size={24} />
            <h3 className="font-heading font-bold text-secondary text-xl">
              5 Warning Signs Your Elevator Needs an Update
            </h3>
          </div>
          <ol className="space-y-4">
            {warningSignsList.map((sign, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-muted-foreground text-sm leading-relaxed">{sign}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};

export default ModernizationSection;
