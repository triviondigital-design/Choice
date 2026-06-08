import { motion } from "framer-motion";
import { Heart, Building, ShieldCheck, Users } from "lucide-react";

const initiatives = [
  { icon: Building, title: "Society Safety Campaigns", desc: "We conduct elevator safety awareness sessions in residential societies, educating residents on safe usage and emergency procedures." },
  { icon: Heart, title: "Hospital Safety Programs", desc: "Regular safety awareness drives in hospitals ensuring elevator safety for patients, staff, and visitors." },
  { icon: Users, title: "Community Training", desc: "Free rescue training sessions for building maintenance staff and security personnel." },
  { icon: ShieldCheck, title: "Safety Compliance Drives", desc: "Helping buildings achieve and maintain safety compliance through inspections and awareness programs." },
];

const SocialResponsibilitySection = () => {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-body font-semibold text-sm tracking-[0.2em] uppercase mb-4 block">
            Giving Back
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-4">
            Social <span className="text-primary">Responsibility</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choice Elevators is committed to creating safer communities through ongoing safety awareness campaigns in societies and hospitals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {initiatives.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-background rounded-xl border border-border p-6 text-center hover:border-primary/30 transition-all shadow-sm"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-primary" size={24} />
              </div>
              <h4 className="font-heading font-bold text-secondary text-sm mb-2">{item.title}</h4>
              <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialResponsibilitySection;
