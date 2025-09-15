import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Building2, 
  MapPin, 
  Calendar, 
  Briefcase, 
  Star, 
  Filter,
  Sparkles,
  Users,
  TrendingUp
} from "lucide-react";

// Mock alumni data - in real app, this would come from API
const mockAlumni = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "Microsoft",
    position: "Senior Software Engineer",
    batch: "2019",
    location: "Seattle, WA",
    avatar: "/api/placeholder/40/40",
    skills: ["React", "TypeScript", "Cloud"],
    rating: 4.9,
    connections: 245,
    isVerified: true,
  },
  {
    id: 2,
    name: "David Rodriguez",
    company: "Google",
    position: "Product Manager",
    batch: "2017",
    location: "Mountain View, CA",
    avatar: "/api/placeholder/40/40",
    skills: ["Product Strategy", "Analytics", "AI"],
    rating: 4.8,
    connections: 189,
    isVerified: true,
  },
  {
    id: 3,
    name: "Emily Johnson",
    company: "Microsoft",
    position: "UX Designer",
    batch: "2020",
    location: "Redmond, WA",
    avatar: "/api/placeholder/40/40",
    skills: ["Design Systems", "Figma", "User Research"],
    rating: 4.9,
    connections: 167,
    isVerified: true,
  },
  {
    id: 4,
    name: "Michael Park",
    company: "Google",
    position: "Machine Learning Engineer",
    batch: "2018",
    location: "New York, NY",
    avatar: "/api/placeholder/40/40",
    skills: ["Python", "TensorFlow", "MLOps"],
    rating: 4.7,
    connections: 203,
    isVerified: true,
  },
];

const AdminSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [results, setResults] = useState(mockAlumni);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);

    // Simulate API call delay
    setTimeout(() => {
      if (!query.trim()) {
        setResults(mockAlumni);
      } else {
        const filtered = mockAlumni.filter(
          (alumni) =>
            alumni.name.toLowerCase().includes(query.toLowerCase()) ||
            alumni.company.toLowerCase().includes(query.toLowerCase()) ||
            alumni.position.toLowerCase().includes(query.toLowerCase()) ||
            alumni.skills.some(skill => skill.toLowerCase().includes(query.toLowerCase()))
        );
        setResults(filtered);
      }
      setIsSearching(false);
    }, 300);
  };

  const quickFilters = ["Microsoft", "Google", "2019", "Seattle", "Product Manager", "Engineer"];

  return (
    <section className="py-24 bg-gradient-to-br from-background via-secondary/5 to-accent/5 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-20 w-40 h-40 ai-gradient rounded-full blur-3xl opacity-20 ai-float"></div>
      <div className="absolute bottom-20 left-20 w-32 h-32 ocean-gradient rounded-full blur-3xl opacity-20 ai-pulse"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass-ai px-6 py-3 rounded-full mb-6 hover-glow">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-white font-medium">AI-Powered Search</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Smart Alumni Discovery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Use our intelligent search engine to find alumni by company, role, skills, or any keyword. 
            Get instant results with AI-enhanced filtering and matching.
          </p>
        </div>

        {/* Search Interface */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative mb-6">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-muted-foreground w-6 h-6" />
            <Input
              type="text"
              placeholder="Search alumni by company, role, skills... (e.g., 'Microsoft', 'Product Manager', 'React')"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-16 pr-16 py-6 text-lg border-2 border-primary/20 focus:border-primary rounded-2xl shadow-medium hover:shadow-glow transition-ai"
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 shadow-ai">
              <Filter className="w-5 h-5" />
            </Button>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-3 justify-center">
            {quickFilters.map((filter) => (
              <Button
                key={filter}
                variant={selectedFilters.includes(filter) ? "default" : "outline"}
                size="sm"
                onClick={() => handleSearch(filter)}
                className="hover-glow transition-ai"
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Search Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
          <div className="text-center p-6 card-gradient rounded-2xl shadow-soft hover-lift">
            <div className="text-3xl font-bold text-primary mb-2">{results.length}</div>
            <div className="text-sm text-muted-foreground">Results Found</div>
          </div>
          <div className="text-center p-6 card-gradient rounded-2xl shadow-soft hover-lift">
            <div className="text-3xl font-bold text-accent mb-2">10K+</div>
            <div className="text-sm text-muted-foreground">Total Alumni</div>
          </div>
          <div className="text-center p-6 card-gradient rounded-2xl shadow-soft hover-lift">
            <div className="text-3xl font-bold text-emerald-500 mb-2">95%</div>
            <div className="text-sm text-muted-foreground">Verified Profiles</div>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {results.map((alumni, index) => (
            <Card 
              key={alumni.id} 
              className="group card-gradient shadow-medium hover-lift border-0 relative overflow-hidden transition-ai"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Verification Badge */}
              {alumni.isVerified && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-glow">
                    ✓ Verified
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16 shadow-medium group-hover:shadow-glow transition-ai">
                    <AvatarImage src={alumni.avatar} alt={alumni.name} />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                      {alumni.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-xl group-hover:text-primary transition-ai">
                      {alumni.name}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      <div className="flex items-center gap-1 mb-1">
                        <Briefcase className="w-4 h-4" />
                        <span className="font-medium">{alumni.position}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-1">
                        <Building2 className="w-4 h-4" />
                        <span className="text-primary font-medium">{alumni.company}</span>
                      </div>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Batch {alumni.batch}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{alumni.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {alumni.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs hover-glow">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{alumni.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-sm">{alumni.connections} connections</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button variant="default" size="sm" className="flex-1 hover-glow">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Connect
                    </Button>
                    <Button variant="outline" size="sm" className="hover-glow">
                      View Profile
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {isSearching && (
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-3 glass-ai px-8 py-4 rounded-full">
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span className="text-white font-medium">Searching with AI...</span>
            </div>
          </div>
        )}

        {results.length === 0 && !isSearching && searchQuery && (
          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-3 bg-muted/50 px-8 py-4 rounded-full">
              <TrendingUp className="w-6 h-6 text-muted-foreground" />
              <span className="text-muted-foreground font-medium">
                No results found for "{searchQuery}". Try different keywords.
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminSearch;