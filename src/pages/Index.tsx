import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RoleCards from "@/components/RoleCards";
import AdminSearch from "@/components/AdminSearch";
import FeatureGrid from "@/components/FeatureGrid";
import OceanHazardPortal from "@/components/OceanHazardPortal";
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
      <AdminSearch />
      <FeatureGrid />
      <OceanHazardPortal />
      <TestimonialSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;