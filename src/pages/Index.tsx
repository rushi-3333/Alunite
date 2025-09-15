import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RoleCards from "@/components/RoleCards";
import FeatureGrid from "@/components/FeatureGrid";
import TestimonialSection from "@/components/TestimonialSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <RoleCards />
      <FeatureGrid />
      <TestimonialSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;