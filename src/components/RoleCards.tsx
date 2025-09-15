import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, BookOpen, Settings, Sparkles, Crown, Award } from "lucide-react";

const roleData = [
  {
    title: "Alumni",
    description: "Connect with fellow graduates, mentor students, and advance your career through our AI-powered network.",
    icon: Users,
    features: ["AI Networking", "Smart Mentorship", "Career Opportunities", "Success Tracking"],
    variant: "alumni" as const,
    gradient: "ai-gradient",
    badge: "Network Leader",
    badgeIcon: Crown,
  },
  {
    title: "Students", 
    description: "Access personalized mentorship, AI-curated opportunities, and career guidance from successful alumni.",
    icon: GraduationCap,
    features: ["AI Career Guidance", "Smart Matching", "Live Mentorship", "Future Planning"],
    variant: "default" as const,
    gradient: "success-gradient",
    badge: "Future Leader",
    badgeIcon: Sparkles,
  },
  {
    title: "Faculty",
    description: "Collaborate with alumni on research, leverage AI insights, and build industry partnerships.",
    icon: BookOpen,
    features: ["Research Collaboration", "AI Analytics", "Industry Connect", "Knowledge Hub"],
    variant: "faculty" as const,
    gradient: "ocean-gradient",
    badge: "Knowledge Expert",
    badgeIcon: Award,
  },
  {
    title: "Administration",
    description: "Manage the platform with AI-powered analytics, smart search, and comprehensive insights.",
    icon: Settings,
    features: ["AI Dashboard", "Smart Search", "Predictive Analytics", "Advanced Management"],
    variant: "admin" as const,
    gradient: "warning-gradient",
    badge: "Platform Admin",
    badgeIcon: Settings,
  },
];

const RoleCards = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background via-secondary/10 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl ai-float"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-xl ai-pulse"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full mb-6 hover-glow">
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">AI-Powered Roles</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Choose Your Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join our intelligent community and access AI-powered features tailored specifically for your role, 
            goals, and aspirations in the digital alumni ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {roleData.map((role, index) => (
            <Card 
              key={role.title} 
              className="group card-gradient shadow-medium hover-lift border-0 relative overflow-hidden transition-ai"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card Background Effect */}
              <div className={`absolute inset-0 ${role.gradient} opacity-0 group-hover:opacity-10 transition-ai`}></div>
              
              {/* Badge */}
              <div className="absolute top-4 right-4 z-10">
                <div className="flex items-center gap-1 bg-gradient-to-r from-primary/20 to-accent/20 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                  <role.badgeIcon className="w-3 h-3 text-primary" />
                  <span className="text-xs font-medium text-primary">{role.badge}</span>
                </div>
              </div>

              <CardHeader className="text-center pb-4 relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-spring shadow-medium group-hover:shadow-glow">
                  <role.icon className="w-10 h-10 text-primary group-hover:text-accent transition-ai" />
                </div>
                <CardTitle className="text-2xl font-bold group-hover:text-primary transition-ai">{role.title}</CardTitle>
                <CardDescription className="text-center text-muted-foreground leading-relaxed">
                  {role.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <ul className="space-y-3 mb-8">
                  {role.features.map((feature, featureIndex) => (
                    <li 
                      key={feature} 
                      className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-ai"
                      style={{ animationDelay: `${(index * 100) + (featureIndex * 50)}ms` }}
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full mr-3 group-hover:shadow-glow transition-ai"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={role.variant} 
                  className="w-full group-hover:scale-105 transition-spring shadow-soft hover:shadow-glow"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Join as {role.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">Not sure which role fits you best?</p>
          <Button variant="outline" className="hover-glow transition-ai">
            Take Our AI Quiz
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RoleCards;