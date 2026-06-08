import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Quotation Request - ${form.service || "General Enquiry"}`;
    const body = `Name: ${form.name}%0D%0APhone: ${form.phone}%0D%0AEmail: ${form.email}%0D%0AService: ${form.service}%0D%0A%0D%0AMessage:%0D%0A${form.message}`;
    window.location.href = `mailto:info@choiceelevators.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    toast({ title: "Query Submitted!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-28 pb-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground mb-4"
          >
            Contact <span className="text-primary">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/70 font-body text-lg max-w-xl mx-auto"
          >
            Get in touch for a free consultation and quotation
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 space-y-8"
            >
              <h2 className="text-2xl font-heading font-bold text-secondary mb-6">Get In Touch</h2>

              {[
                { icon: Phone, title: "Phone", lines: ["+91 78881 21200", "+91 77987 77207"] },
                { icon: Mail, title: "Email", lines: ["info@choiceelevators.com"] },
                { icon: MapPin, title: "Mumbai Store", lines: ["Vashi, Maharashtra, India"], mapLink: "https://maps.app.goo.gl/ZC41pBDoidf88K4z8" },
                { icon: MapPin, title: "Pune Store", lines: ["Pune, Maharashtra, India"], mapLink: "https://maps.app.goo.gl/N49CXEogVaVmbCTv9?g_st=awb" },
                { icon: Clock, title: "Working Hours", lines: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: Emergency Only"] },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="text-primary" size={22} />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{item.title}</h3>
                    {item.lines.map((line) => (
                      item.mapLink ? (
                        <a key={line} href={item.mapLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground font-body text-sm hover:text-primary transition-colors block">
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-muted-foreground font-body text-sm">{line}</p>
                      )
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Store Locations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div>
                  <h4 className="font-heading font-semibold text-foreground text-sm mb-2 flex items-center gap-2">
                    <MapPin className="text-primary" size={14} /> Mumbai Store
                  </h4>
                  <a
                    href="https://maps.app.goo.gl/ZC41pBDoidf88K4z8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden border border-border h-40 hover:border-primary/50 transition-colors"
                  >
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995!3d19.08219865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title="Choice Elevators Mumbai Store"
                    />
                  </a>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-foreground text-sm mb-2 flex items-center gap-2">
                    <MapPin className="text-primary" size={14} /> Pune Store
                  </h4>
                  <a
                    href="https://maps.app.goo.gl/N49CXEogVaVmbCTv9?g_st=awb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden border border-border h-40 hover:border-primary/50 transition-colors"
                  >
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242118.63922912276!2d73.69921995!3d18.52043035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67496180%3A0x68d81fa66a6f28f1!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title="Choice Elevators Pune Store"
                    />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Query / Quotation Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border">
                <h2 className="text-2xl font-heading font-bold text-secondary mb-2">Request a Quotation</h2>
                <p className="text-muted-foreground font-body text-sm mb-8">Fill in the details and we'll provide a customized quote</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-body font-semibold text-foreground mb-1.5 block">Full Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-body font-semibold text-foreground mb-1.5 block">Phone Number *</label>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-body font-semibold text-foreground mb-1.5 block">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-body font-semibold text-foreground mb-1.5 block">Service Required *</label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    >
                      <option value="">Select a service</option>
                      <option value="installation">New Elevator Installation</option>
                      <option value="maintenance">Annual Maintenance (AMC)</option>
                      <option value="modernization">Elevator Modernization</option>
                      <option value="repair">Repair & Troubleshooting</option>
                      <option value="consultation">Free Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-body font-semibold text-foreground mb-1.5 block">Your Message / Requirements</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      placeholder="Describe your requirements, building type, number of floors, etc."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-body font-semibold text-base flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                  >
                    Submit Query <Send size={18} />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
