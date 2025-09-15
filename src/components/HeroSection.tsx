import { Button } from "@/components/ui/button";
import { GraduationCap, Sparkles, Brain, Zap } from "lucide-react";
import heroImage from "@/assets/hero-alumni.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Alumni community celebration" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
        <div className="absolute inset-0 hero-glow opacity-50 ai-float"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 ai-pulse">
        <div className="w-16 h-16 glass-ai rounded-full flex items-center justify-center">
          <Brain className="w-8 h-8 text-white" />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <div className="space-y-8 animate-fade-in">
          {/* AI Badge */}
          <div className="inline-flex items-center gap-2 glass-ai px-6 py-3 rounded-full mb-6 hover-glow transition-ai">
            <Zap className="w-5 h-5 text-white ai-pulse" />
            <span className="text-white font-medium">AI-Powered Alumni Platform</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Connecting Alumni,
            <br />
            <span className="ai-gradient bg-clip-text text-transparent">
              Empowering Students,
            </span>
            <br />
            <span className="text-white">Building Futures</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            The next-generation platform for centralized alumni data management, 
            AI-powered networking, and integrated community services.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button 
              variant="hero" 
              size="lg" 
              className="px-12 py-6 text-lg font-semibold hover-lift shadow-glow ai-pulse"
            >
              <GraduationCap className="w-6 h-6 mr-2" />
              Get Started Today
            </Button>
            <Button 
              variant="glass" 
              size="lg" 
              className="px-8 py-6 text-lg hover-glow transition-ai"
            >
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white ai-pulse">10K+</div>
              <div className="text-white/80">Active Alumni</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white ai-pulse">500+</div>
              <div className="text-white/80">Universities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white ai-pulse">95%</div>
              <div className="text-white/80">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;