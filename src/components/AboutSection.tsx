import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <h2 className="text-4xl font-bold mb-6">Bridging Past, Present & Future</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              AlumniConnect is more than just a networking platform. We're a comprehensive ecosystem 
              that strengthens the lifelong bonds between educational institutions and their graduates, 
              creating opportunities for meaningful connections, career advancement, and community impact.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To create the world's most engaging alumni community platform that fosters 
                    lifelong connections and drives career success.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Our Vision</h3>
                  <p className="text-muted-foreground">
                    A world where every graduate has access to meaningful mentorship, career 
                    opportunities, and a supportive professional network.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Our Values</h3>
                  <p className="text-muted-foreground">
                    Community, integrity, innovation, and inclusivity guide everything we do 
                    in building bridges between generations of learners.
                  </p>
                </div>
              </div>
            </div>

            <Button variant="default" size="lg">
              Learn More About Us
            </Button>
          </div>

          {/* Right Column - Stats Cards */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="card-gradient shadow-soft border-0 text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-primary mb-2">2019</div>
                <div className="text-sm text-muted-foreground">Founded</div>
              </CardContent>
            </Card>
            
            <Card className="card-gradient shadow-soft border-0 text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-primary mb-2">150+</div>
                <div className="text-sm text-muted-foreground">Universities</div>
              </CardContent>
            </Card>
            
            <Card className="card-gradient shadow-soft border-0 text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-primary mb-2">1M+</div>
                <div className="text-sm text-muted-foreground">Connections Made</div>
              </CardContent>
            </Card>
            
            <Card className="card-gradient shadow-soft border-0 text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-primary mb-2">$50M+</div>
                <div className="text-sm text-muted-foreground">Donations Raised</div>
              </CardContent>
            </Card>

            <Card className="card-gradient shadow-medium border-0 col-span-2 p-6">
              <CardContent className="p-0 text-center">
                <div className="text-2xl font-bold text-accent mb-2">Join the Movement</div>
                <p className="text-sm text-muted-foreground mb-4">
                  Be part of a community that's reshaping how alumni connect and support each other.
                </p>
                <Button variant="hero" className="w-full">
                  Get Started Today
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;