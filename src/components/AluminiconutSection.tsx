import { Users, Award, Globe, BookOpen, Heart, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AluminiconutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Alumni Network Excellence",
      description: "Connect with thousands of successful alumni across industries worldwide. Build meaningful relationships that last a lifetime."
    },
    {
      icon: Award,
      title: "Achievement Recognition",
      description: "Celebrate and showcase alumni achievements, creating inspiring success stories that motivate current students and fellow graduates."
    },
    {
      icon: Globe,
      title: "Global Community",
      description: "Access a worldwide network of professionals from diverse backgrounds, enabling cross-cultural collaboration and opportunities."
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description: "Engage in lifelong learning through webinars, workshops, and knowledge sharing sessions led by industry experts."
    },
    {
      icon: Heart,
      title: "Meaningful Giving",
      description: "Support your alma mater through various giving opportunities, from scholarships to infrastructure development projects."
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Accelerate your professional journey through mentorship programs, job opportunities, and entrepreneurship support."
    }
  ];

  const stats = [
    { number: "50,000+", label: "Active Alumni" },
    { number: "180+", label: "Countries" },
    { number: "95%", label: "Success Rate" },
    { number: "$2.5M", label: "Scholarships Funded" }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/10" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-secondary/15 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About Aluminiconut
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Aluminiconut is a revolutionary digital platform that transforms how educational institutions connect, engage, and empower their alumni communities. Our innovative approach combines cutting-edge technology with human-centered design to create meaningful connections that last a lifetime.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-lg text-muted-foreground">
                To bridge the gap between educational institutions and their graduates by creating a vibrant, engaged alumni community that drives mutual growth, success, and positive impact on society.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:scale-105 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Vision Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-foreground mb-6">Our Vision</h3>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We envision a world where alumni networks are not just databases of graduates, but thriving ecosystems of continuous learning, mutual support, and collective impact. Through Aluminiconut, we're building the future of alumni engagement - one connection at a time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AluminiconutSection;