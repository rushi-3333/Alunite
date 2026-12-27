import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeatureGrid from "@/components/FeatureGrid";
import RoleCards from "@/components/RoleCards";
import AlumniAchievements from "@/components/AlumniAchievements";
import { PublicEventsSection } from "@/components/PublicEventsSection";
import { PublicJobsSection } from "@/components/PublicJobsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeatureGrid />
      <RoleCards />
      <AlumniAchievements />
      <PublicEventsSection />
      <PublicJobsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;