import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Network, 
  MessageSquare, 
  Calendar, 
  Briefcase, 
  Heart, 
  TrendingUp,
  Users,
  Award,
  Search
} from "lucide-react";

const features = [
  {
    title: "Networking Hub",
    description: "Connect with alumni worldwide by batch, industry, location, and interests.",
    icon: Network,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "Career Portal",
    description: "Access job postings, internships, and career opportunities shared by alumni.",
    icon: Briefcase,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    title: "Events & Reunions",
    description: "Stay updated on alumni events, reunions, and networking gatherings.",
    icon: Calendar,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    title: "Discussion Forums",
    description: "Engage in meaningful conversations and share knowledge with the community.",
    icon: MessageSquare,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    title: "Mentorship Programs",
    description: "Connect experienced alumni with current students for guidance and support.",
    icon: Users,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
  {
    title: "Alumni Giving",
    description: "Support your alma mater through donations, sponsorships, and fundraising.",
    icon: Heart,
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    title: "Analytics Dashboard",
    description: "Track engagement, contributions, and platform analytics in real-time.",
    icon: TrendingUp,
    color: "text-cyan-500",
    bg: "bg-cyan-50",
  },
  {
    title: "Achievement Recognition",
    description: "Celebrate success stories and recognize outstanding contributions.",
    icon: Award,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    title: "Smart Search",
    description: "Find alumni, opportunities, and resources with AI-powered search.",
    icon: Search,
    color: "text-gray-500",
    bg: "bg-gray-50",
  },
];

const FeatureGrid = () => {
  return (
    <section id="features" className="py-20 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build lasting connections and advance your career within our alumni network.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="card-gradient shadow-soft hover-lift border-0 group">
              <CardHeader>
                <div className={`w-12 h-12 ${feature.bg} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-spring`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;