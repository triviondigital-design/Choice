import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Mail, Send, ChevronDown, Minus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const serviceOptions = ["Installation", "Maintenance", "Modernization", "AMC Plans"];

const ContactPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
      setIsMinimized(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast({ title: "Required fields missing", description: "Please fill in Name and Mobile Number.", variant: "destructive" });
      return;
    }
    const subject = `New Enquiry - ${form.service || "General"}`;
    const body = `Name: ${form.name}%0D%0APhone: ${form.phone}%0D%0AEmail: ${form.email}%0D%0AService: ${form.service}%0D%0A%0D%0AMessage:%0D%0A${form.message}`;
    window.location.href = `mailto:info@choiceelevators.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    toast({ title: "Message Sent!", description: "We'll get back to you shortly." });
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
    setIsOpen(false);
    setIsMinimized(false);
  };

  return (
    <>
      <motion.button
        onClick={() => { setIsOpen(true); setIsMinimized(false); }}
        className="fixed bottom-6 left-6 z-50 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg font-semibold text-sm flex items-center gap-2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Mail size={18} />
        Contact Us
      </motion.button>

      <AnimatePresence>
        {isOpen && !isMinimized && (
          <>
            <motion.div
              className="fixed inset-0 bg-secondary/60 backdrop-blur-sm z-[60]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMinimized(true)}
            />

            <motion.div
              className="fixed inset-0 z-[70] flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-background rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-border"
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 50 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                {/* Header */}
                <div className="bg-navy-gradient p-6 relative">
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsMinimized(true)}
                      aria-label="Minimize"
                      className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                    >
                      <Minus size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Close"
                      className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-secondary-foreground">
                    Get In Touch
                  </h3>
                  <p className="text-secondary-foreground/60 text-sm mt-1">
                    We'd love to hear from you!
                  </p>
                  <div className="flex gap-4 mt-4">
                    <a href="tel:+917888121200" className="flex items-center gap-2 text-primary text-sm font-semibold">
                      <Phone size={14} /> +91 78881 21200
                    </a>
                    <a href="tel:+917798777207" className="flex items-center gap-2 text-primary text-sm font-semibold">
                      <Phone size={14} /> +91 77987 77207
                    </a>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Name <span className="text-destructive">*</span>
                    </label>
                    <Input
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Mobile Number <span className="text-destructive">*</span>
                    </label>
                    <Input
                      placeholder="+91 XXXXX XXXXX"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Email
                    </label>
                    <Input
                      placeholder="Email Address"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Select Service
                    </label>
                    <div className="relative">
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full h-10 px-3 pr-10 rounded-md border border-input bg-background text-sm text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <option value="">Choose a service...</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell us about your requirement..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <Button type="submit" className="w-full rounded-full gap-2" size="lg">
                    <Send size={16} />
                    Send Message
                  </Button>
                </form>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.button
            onClick={() => setIsMinimized(false)}
            className="fixed bottom-6 right-6 z-[70] bg-navy-gradient text-secondary-foreground pl-5 pr-3 py-3 rounded-full shadow-2xl font-semibold text-sm flex items-center gap-3 border border-border"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            whileHover={{ scale: 1.03 }}
          >
            <Mail size={16} className="text-primary" />
            Get In Touch
            <span
              role="button"
              aria-label="Close"
              onClick={(e) => { e.stopPropagation(); setIsOpen(false); setIsMinimized(false); }}
              className="ml-1 p-1 rounded-full hover:bg-secondary-foreground/10"
            >
              <X size={14} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default ContactPopup;
