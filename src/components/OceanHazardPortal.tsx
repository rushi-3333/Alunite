import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Waves, 
  AlertTriangle, 
  MapPin, 
  Calendar, 
  Users, 
  TrendingUp,
  Camera,
  Upload,
  Globe,
  Activity,
  Zap,
  Shield
} from "lucide-react";

const mockReports = [
  {
    id: 1,
    title: "Oil Spill Detected - Pacific Coast",
    location: "California Coast, 36.7783° N, 119.4179° W",
    severity: "High",
    reporter: "Dr. Maria Santos (Marine Biology, Class of 2015)",
    date: "2 hours ago",
    description: "Large oil slick observed approximately 50km off the coast...",
    status: "Active",
    upvotes: 23,
    category: "Pollution"
  },
  {
    id: 2,
    title: "Unusual Fish Die-off Event",
    location: "Gulf of Mexico, 29.3117° N, 89.8617° W",
    severity: "Medium",
    reporter: "Prof. James Chen (Environmental Science)",
    date: "6 hours ago",
    description: "Significant number of dead fish observed washing ashore...",
    status: "Under Investigation",
    upvotes: 18,
    category: "Marine Life"
  },
  {
    id: 3,
    title: "Coral Bleaching Alert",
    location: "Great Barrier Reef, Australia",
    severity: "High",
    reporter: "Sarah Mitchell (Alumni, Marine Conservation)",
    date: "1 day ago",
    description: "Extensive coral bleaching observed in northern sectors...",
    status: "Confirmed",
    upvotes: 45,
    category: "Climate Impact"
  }
];

const OceanHazardPortal = () => {
  const [activeTab, setActiveTab] = useState("reports");
  const [newReport, setNewReport] = useState({
    title: "",
    location: "",
    description: "",
    category: "",
    severity: ""
  });

  const severityColors = {
    Low: "bg-green-500",
    Medium: "bg-yellow-500", 
    High: "bg-red-500"
  };

  return (
    <section className="py-24 bg-gradient-to-br from-background via-ocean/5 to-teal/5 relative overflow-hidden">
      {/* Ocean-themed Background Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 ocean-gradient rounded-full blur-3xl opacity-20 wave-animation"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-full blur-3xl ripple-effect"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass-ocean px-6 py-3 rounded-full mb-6 hover-glow">
            <Waves className="w-5 h-5 text-white" />
            <span className="text-white font-medium">Ocean Intelligence Platform</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 ocean-gradient bg-clip-text text-transparent">
            Marine Hazard Reporting
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Collaborative platform for real-time ocean hazard reporting, environmental monitoring, 
            and marine conservation through our global alumni network of researchers and scientists.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex glass-ocean rounded-2xl p-2">
            <Button
              variant={activeTab === "reports" ? "default" : "ghost"}
              onClick={() => setActiveTab("reports")}
              className="px-6 py-3 rounded-xl transition-ai text-white"
            >
              <Activity className="w-5 h-5 mr-2" />
              Live Reports
            </Button>
            <Button
              variant={activeTab === "submit" ? "default" : "ghost"}
              onClick={() => setActiveTab("submit")}
              className="px-6 py-3 rounded-xl transition-ai text-white"
            >
              <Upload className="w-5 h-5 mr-2" />
              Submit Report
            </Button>
            <Button
              variant={activeTab === "map" ? "default" : "ghost"}
              onClick={() => setActiveTab("map")}
              className="px-6 py-3 rounded-xl transition-ai text-white"
            >
              <Globe className="w-5 h-5 mr-2" />
              Global Map
            </Button>
            <Button
              variant={activeTab === "analytics" ? "default" : "ghost"}
              onClick={() => setActiveTab("analytics")}
              className="px-6 py-3 rounded-xl transition-ai text-white"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Analytics
            </Button>
          </div>
        </div>

        {/* Live Reports Tab */}
        {activeTab === "reports" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center p-6 card-gradient rounded-2xl shadow-ocean hover-lift">
                <div className="text-3xl font-bold text-red-500 mb-2">12</div>
                <div className="text-sm text-muted-foreground">Active Alerts</div>
              </div>
              <div className="text-center p-6 card-gradient rounded-2xl shadow-ocean hover-lift">
                <div className="text-3xl font-bold text-blue-500 mb-2">156</div>
                <div className="text-sm text-muted-foreground">Total Reports</div>
              </div>
              <div className="text-center p-6 card-gradient rounded-2xl shadow-ocean hover-lift">
                <div className="text-3xl font-bold text-green-500 mb-2">89</div>
                <div className="text-sm text-muted-foreground">Verified Cases</div>
              </div>
              <div className="text-center p-6 card-gradient rounded-2xl shadow-ocean hover-lift">
                <div className="text-3xl font-bold text-teal-500 mb-2">24</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mockReports.map((report, index) => (
                <Card 
                  key={report.id} 
                  className="group card-gradient shadow-ocean hover-lift border-0 relative overflow-hidden transition-ai"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="absolute top-0 left-0 w-full h-1 ocean-gradient"></div>
                  
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-5 h-5 text-orange-500" />
                          <Badge className={`${severityColors[report.severity as keyof typeof severityColors]} text-white shadow-glow`}>
                            {report.severity} Priority
                          </Badge>
                          <Badge variant="outline" className="hover-glow">
                            {report.category}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-ai">
                          {report.title}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-2">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{report.location}</span>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {report.description}
                      </p>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          <span className="font-medium">{report.reporter}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{report.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <Badge 
                          variant={report.status === "Active" ? "destructive" : "secondary"}
                          className="hover-glow"
                        >
                          <Shield className="w-3 h-3 mr-1" />
                          {report.status}
                        </Badge>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" className="hover-glow">
                              <TrendingUp className="w-4 h-4 text-green-500" />
                              <span className="ml-1 text-sm">{report.upvotes}</span>
                            </Button>
                          </div>
                          <Button variant="outline" size="sm" className="hover-glow">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Submit Report Tab */}
        {activeTab === "submit" && (
          <div className="max-w-2xl mx-auto">
            <Card className="card-gradient shadow-ocean border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Submit New Hazard Report</CardTitle>
                <CardDescription className="text-center">
                  Help protect our oceans by reporting environmental hazards and marine incidents
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Report Title</label>
                    <Input 
                      placeholder="Brief description of the hazard..."
                      value={newReport.title}
                      onChange={(e) => setNewReport({...newReport, title: e.target.value})}
                      className="transition-ai hover:shadow-soft focus:shadow-glow"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <Input 
                      placeholder="Coordinates or location name..."
                      value={newReport.location}
                      onChange={(e) => setNewReport({...newReport, location: e.target.value})}
                      className="transition-ai hover:shadow-soft focus:shadow-glow"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <select 
                      className="w-full px-3 py-2 border rounded-md transition-ai hover:shadow-soft focus:shadow-glow"
                      value={newReport.category}
                      onChange={(e) => setNewReport({...newReport, category: e.target.value})}
                    >
                      <option value="">Select category...</option>
                      <option value="Pollution">Pollution</option>
                      <option value="Marine Life">Marine Life</option>
                      <option value="Climate Impact">Climate Impact</option>
                      <option value="Chemical Spill">Chemical Spill</option>
                      <option value="Plastic Waste">Plastic Waste</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Severity</label>
                    <select 
                      className="w-full px-3 py-2 border rounded-md transition-ai hover:shadow-soft focus:shadow-glow"
                      value={newReport.severity}
                      onChange={(e) => setNewReport({...newReport, severity: e.target.value})}
                    >
                      <option value="">Select severity...</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <Textarea 
                    placeholder="Provide detailed information about the hazard, including observations, potential impacts, and any immediate actions taken..."
                    rows={4}
                    value={newReport.description}
                    onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                    className="transition-ai hover:shadow-soft focus:shadow-glow"
                  />
                </div>

                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-ai">
                  <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">Upload photos or evidence</p>
                  <Button variant="outline" className="hover-glow">
                    Choose Files
                  </Button>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button className="flex-1 ocean-gradient hover-lift shadow-ocean">
                    <Zap className="w-5 h-5 mr-2" />
                    Submit Report
                  </Button>
                  <Button variant="outline" className="hover-glow">
                    Save Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Placeholder for other tabs */}
        {activeTab === "map" && (
          <div className="text-center py-20">
            <div className="glass-ocean p-12 rounded-2xl inline-block">
              <Globe className="w-16 h-16 text-white mx-auto mb-4 ai-float" />
              <h3 className="text-2xl font-bold text-white mb-4">Interactive Global Map</h3>
              <p className="text-white/80 mb-6">Real-time visualization of ocean hazards worldwide</p>
              <Button variant="secondary" size="lg">
                Launch Map View
              </Button>
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="text-center py-20">
            <div className="glass-ai p-12 rounded-2xl inline-block">
              <TrendingUp className="w-16 h-16 text-white mx-auto mb-4 ai-pulse" />
              <h3 className="text-2xl font-bold text-white mb-4">AI-Powered Analytics</h3>
              <p className="text-white/80 mb-6">Advanced insights and predictive modeling for marine conservation</p>
              <Button variant="secondary" size="lg">
                View Analytics Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default OceanHazardPortal;