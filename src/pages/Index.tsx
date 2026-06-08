import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ElevatorsGrid from "@/components/ElevatorsGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import MissionSection from "@/components/MissionSection";
import ConsultationSection from "@/components/ConsultationSection";
import SecuritySection from "@/components/SecuritySection";
import ModernizationSection from "@/components/ModernizationSection";
import AMCSection from "@/components/AMCSection";
import SocialResponsibilitySection from "@/components/SocialResponsibilitySection";
import ProjectsSection from "@/components/ProjectsSection";
import GoogleReviews from "@/components/GoogleReviews";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ContactPopup from "@/components/ContactPopup";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ElevatorsGrid />
      <WhyChooseUs />
      <MissionSection />
      <ConsultationSection />
      <SecuritySection />
      <ModernizationSection />
      <AMCSection />
      <SocialResponsibilitySection />
      <ProjectsSection />
      <GoogleReviews />
      <FAQSection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
      <ContactPopup />
    </div>
  );
};

export default Index;
