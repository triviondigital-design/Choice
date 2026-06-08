import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import tractionImg from "@/assets/elevator-traction.jpg";
import hydraulicImg from "@/assets/elevator-hydraulic.jpg";
import mrlImg from "@/assets/elevator-mrl.jpg";
import vacuumImg from "@/assets/elevator-vacuum.jpg";
import freightImg from "@/assets/elevator-freight.jpg";
import dumbwaiterImg from "@/assets/elevator-dumbwaiter.jpg";

const elevators = [
  { name: "Traction Elevators", desc: "Ideal for mid to high-rise buildings using ropes and pulleys.", detail: "Uses counterweights for energy efficiency. Speeds up to 500 ft/min. Best for buildings over 6 stories. Low maintenance costs.", img: tractionImg },
  { name: "Hydraulic Elevators", desc: "Powered by a piston that travels inside a cylinder.", detail: "Cost-effective for low-rise buildings. Smooth ride quality. No machine room on top. Supports heavy loads up to 10,000 lbs.", img: hydraulicImg },
  { name: "Machine Room Less (MRL)", desc: "Space-saving design with the machine in the hoistway.", detail: "Saves up to 10% building space. Energy-efficient gearless motors. Lower installation costs. Ideal for modern buildings.", img: mrlImg },
  { name: "Vacuum Elevators", desc: "Air-driven, eco-friendly panoramic residential lifts.", detail: "No pit, machine room, or shaft required. Self-supporting structure. 360° panoramic view. Runs on minimal electricity.", img: vacuumImg },
  { name: "Freight Elevators", desc: "Heavy-duty lifts for goods and service applications.", detail: "Capacity up to 20,000 lbs. Reinforced car structure. Wide door openings. Custom sizes for industrial needs.", img: freightImg },
  { name: "Dumbwaiters", desc: "Small freight elevators intended to carry objects.", detail: "Perfect for restaurants & hotels. Compact design. Multiple stop capability. Manual or automatic operation.", img: dumbwaiterImg },
];

const ElevatorsGrid = () => {
  return (
    <section id="elevators" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-muted-foreground mb-2 tracking-widest uppercase text-sm font-body">Our Range of</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">ELEVATORS</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {elevators.map((elev, i) => (
            <motion.div
              key={elev.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-[420px] md:h-[480px]"
            >
              <img
                src={elev.img}
                alt={elev.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay - darkens more on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent transition-all duration-500 group-hover:from-secondary/95 group-hover:via-secondary/70 group-hover:to-secondary/50" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 transition-all duration-500">
                <h4 className="font-heading font-bold text-2xl md:text-3xl text-primary-foreground mb-2 transition-transform duration-500 group-hover:-translate-y-4">
                  {elev.name}
                </h4>

                <p className="text-primary-foreground/70 text-sm font-body mb-1 transition-all duration-500 group-hover:opacity-0 group-hover:-translate-y-2">
                  {elev.desc}
                </p>

                <div className="w-12 h-1 bg-primary rounded-full mb-3 transition-all duration-500 group-hover:w-20" />

                {/* Detail + Learn More - reveals on hover */}
                <div className="overflow-hidden max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-48 group-hover:opacity-100">
                  <p className="text-primary-foreground/80 text-sm leading-relaxed font-body mb-4">
                    {elev.detail}
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-body font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Learn More <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ElevatorsGrid;
