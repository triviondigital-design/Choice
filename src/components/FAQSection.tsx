import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "How often should an elevator be serviced?",
    a: "We recommend servicing elevators every 3 months for optimal performance. Our AMC plans include regular inspections, lubrication, and safety checks to ensure your elevator operates smoothly and meets all safety standards.",
  },
  {
    q: "How long does elevator installation take?",
    a: "Installation typically takes 8-12 weeks depending on the type of elevator and building specifications. Our team ensures minimal disruption to your building operations during the installation process.",
  },
  {
    q: "What is the average lifespan of an elevator?",
    a: "A well-maintained elevator typically lasts 20-25 years. With our modernization services, we can extend the life of your existing elevator by upgrading key components like the control panel, motor, and safety systems.",
  },
  {
    q: "What safety features are included in your elevators?",
    a: "All our elevators come with multi-layer safety systems including overspeed governors, emergency brakes, door sensors, fire-rated doors, auto-rescue devices (ARD), and 24/7 remote monitoring systems.",
  },
  {
    q: "What types of AMC plans do you offer?",
    a: "We offer Essential and Premium AMC plans. The Essential plan covers regular maintenance and inspections, while the Premium plan includes comprehensive coverage with spare parts, priority response, and modernization discounts.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase mb-4">
            <HelpCircle size={16} />
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Find answers to common questions about our elevator services, maintenance, and safety standards.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card border border-border rounded-xl px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
