import { motion } from "framer-motion";
import { CheckCircle, Shield, Download, Star } from "lucide-react";

const contracts = [
  {
    icon: Shield,
    title: "Premium AMC",
    subtitle: "FULL – Comprehensive Contract",
    features: [
      "Safety testing",
      "Maintenance controller and programs",
      "12 Months Maintenance – 12 Services",
      { text: "Unlimited", highlight: true, suffix: " Breakdown Support" },
      "24/7 emergency callback attendance",
      "Free rescue training every 6 months",
    ],
    pdf: "/docs/Premium_AMC_Contract.pdf",
    pdfLabel: "Download Brochure",
    highlight: true,
  },
  {
    icon: CheckCircle,
    title: "Essential AMC",
    subtitle: "SEMI – Comprehensive Contract",
    features: [
      "Regular safety inspections",
      "Scheduled monthly servicing",
      "Priority callback support",
      "Controller program maintenance",
      "Technical cleaning included",
    ],
    pdf: "/docs/Essential_AMC_Contract.pdf",
    pdfLabel: "Download Brochure",
    highlight: false,
  },
];

const AMCSection = () => {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body font-bold text-sm tracking-[0.2em] uppercase mb-4">
            Annual Maintenance Contract
          </p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-4">
            AMC Plans
          </h2>
          <p className="text-muted-foreground font-medium max-w-2xl mx-auto">
            CHOICE provides elevator maintenance contracts to suit your needs and budget.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {contracts.map((contract, i) => (
            <motion.div
              key={contract.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`bg-background rounded-xl border p-8 transition-all flex flex-col relative ${
                contract.highlight
                  ? "border-primary ring-2 ring-primary/30 shadow-xl shadow-primary/10 scale-[1.02]"
                  : "border-border hover:shadow-lg"
              }`}
            >
              {contract.highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-foreground bg-primary px-4 py-1.5 rounded-full shadow-lg">
                  <Star size={12} className="fill-current" /> Most Popular
                </span>
              )}
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <contract.icon className="text-primary" size={26} />
              </div>
              <h3 className="font-heading font-bold text-secondary text-xl mb-1">{contract.title}</h3>
              <p className="text-sm font-semibold text-muted-foreground mb-5">{contract.subtitle}</p>
              <ul className="space-y-3 flex-1">
                {contract.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm font-medium text-muted-foreground">
                    <CheckCircle className="text-primary mt-0.5 flex-shrink-0" size={14} />
                    <span>
                      {typeof f === "string" ? f : (
                        <>
                          <span className="text-primary font-bold text-base">{f.text}</span>
                          {f.suffix}
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {contract.pdf && (
                <a
                  href={contract.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 font-bold text-sm px-5 py-3 rounded-lg transition-colors ${
                    contract.highlight
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-foreground border border-border hover:border-primary/30"
                  }`}
                >
                  <Download size={16} />
                  {contract.pdfLabel}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AMCSection;
