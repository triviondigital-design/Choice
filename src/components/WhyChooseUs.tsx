import { motion } from "framer-motion";
import { Award, Clock, ShieldCheck, HeadphonesIcon, Cog, Users, Building2, BadgeCheck, Phone, Zap, Landmark } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const stats = [
  { icon: Building2, value: 500, suffix: "+", label: "Installations" },
  { icon: Clock, value: 15, suffix: "+", label: "Years Experience" },
  { icon: Phone, value: 24, suffix: "/7", label: "Support", subtext: "365 Days" },
  { icon: BadgeCheck, value: 0, suffix: "ISO", label: "Certified", isText: true },
];

const features = [
  { icon: ShieldCheck, label: "Genuine Spare Parts", desc: "Timely delivery of genuine spare parts with full regulatory compliance" },
  { icon: Users, label: "Dubai MNC Trained Engineers", desc: "Professional engineers with years of experience in international elevator companies" },
  { icon: Zap, label: "Fast Response & On-Time Service", desc: "Quick turnaround on all service calls with guaranteed on-time arrival and resolution", highlight: true },
  { icon: Award, label: "Reliable & Compliant", desc: "Comprehensive repair standards with strong focus on safety regulations" },
  { icon: HeadphonesIcon, label: "24/7 Emergency Support", desc: "Round-the-clock callback support for emergencies and faults" },
  { icon: Cog, label: "High Quality Components", desc: "Only premium quality products and components used in all installations" },
];

const Counter = ({ target, suffix, isText }: { target: number; suffix: string; isText?: boolean }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || isText) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, target, isText]);

  if (isText) return <div ref={ref} className="text-4xl md:text-5xl font-heading font-bold text-primary">{suffix}</div>;
  return <div ref={ref} className="text-4xl md:text-5xl font-heading font-bold text-primary">{count}{suffix}</div>;
};

const WhyChooseUs = () => {
  return (
    <section className="relative py-24 overflow-hidden" style={{ backgroundColor: "#f7f9fb" }}>
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Why Choose <span className="text-primary">CHOICE</span> Elevators?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No matter which elevators you operate, we ensure timely delivery of genuine spare parts and guarantee conformity with all relevant regulatory and safety standards.
          </p>
        </motion.div>

        {/* Government Authorized Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 150 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex items-center gap-3 bg-primary/10 border-2 border-primary/30 rounded-full px-6 py-3 shadow-md">
            <Landmark className="text-primary" size={22} />
            <span className="font-heading font-bold text-foreground text-base md:text-lg">Government Authorized Contractor</span>
            <BadgeCheck className="text-primary" size={20} />
          </div>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto my-14">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center bg-background rounded-xl border border-border p-6 shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="text-primary" size={22} />
              </div>
              <Counter target={stat.value} suffix={stat.suffix} isText={stat.isText} />
              <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
              {stat.subtext && (
                <p className="text-primary text-xs font-bold mt-0.5">{stat.subtext}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3 } }}
              className={`flex flex-col items-center text-center gap-3 p-6 bg-background rounded-xl border transition-all shadow-sm ${
                feature.highlight
                  ? "border-primary/50 ring-2 ring-primary/20 shadow-md"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                feature.highlight ? "bg-primary/25" : "bg-primary/15"
              }`}>
                <feature.icon className="text-primary" size={28} />
              </div>
              <h4 className="font-semibold text-foreground">{feature.label}</h4>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
