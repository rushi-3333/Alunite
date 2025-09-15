import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, BookOpen, Settings } from "lucide-react";

const roleData = [
  {
    title: "Alumni",
    description: "Connect with fellow graduates, mentor students, and advance your career through our extensive network.",
    icon: Users,
    features: ["Professional Networking", "Mentorship Programs", "Career Opportunities", "Alumni Directory"],
    variant: "alumni" as const,
  },
  {
    title: "Students", 
    description: "Access mentorship, internships, and career guidance from successful alumni in your field.",
    icon: GraduationCap,
    features: ["Career Guidance", "Internship Opportunities", "Alumni Mentorship", "Networking Events"],
    variant: "default" as const,
  },
  {
    title: "Faculty",
    description: "Collaborate with alumni on research, guest lectures, and industry partnerships.",
    icon: BookOpen,
    features: ["Research Collaboration", "Guest Lectures", "Industry Partnerships", "Academic Network"],
    variant: "faculty" as const,
  },
  {
    title: "Administration",
    description: "Manage the platform, oversee user verification, and access comprehensive analytics.",
    icon: Settings,
    features: ["User Management", "Data Analytics", "Content Management", "System Administration"],
    variant: "admin" as const,
  },
];

const RoleCards = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Choose Your Role</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join our community and access features tailored specifically for your needs and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roleData.map((role) => (
            <Card key={role.title} className="card-gradient shadow-medium hover-lift border-0">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <role.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{role.title}</CardTitle>
                <CardDescription className="text-center">{role.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {role.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant={role.variant} className="w-full">
                  Join as {role.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleCards;