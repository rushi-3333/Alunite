import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AlumniAchievements from "@/components/AlumniAchievements";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <AlumniAchievements />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;