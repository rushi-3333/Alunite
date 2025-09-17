import React, { useState } from 'react'
import { Search, Filter, MapPin, Calendar, Building2, CheckCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

// Enhanced mock data with diverse domains and companies
const mockAlumni = [
  {
    id: 1,
    name: "Sarah Chen",
    initials: "SC",
    position: "Senior Software Engineer",
    company: "Microsoft",
    companyColor: "bg-blue-600",
    batch: "2019",
    location: "Seattle, WA",
    skills: ["React", "TypeScript", "Azure"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 2,
    name: "David Rodriguez",
    initials: "DR",
    position: "Product Manager",
    company: "Google",
    companyColor: "bg-red-500",
    batch: "2017",
    location: "Mountain View, CA",
    skills: ["Product Strategy", "Analytics", "AI/ML"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Emily Johnson",
    initials: "EJ",
    position: "UX Designer",
    company: "Microsoft",
    companyColor: "bg-blue-600",
    batch: "2020",
    location: "Redmond, WA",
    skills: ["Figma", "Design Systems", "User Research"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Michael Park",
    initials: "MP",
    position: "Data Scientist",
    company: "Netflix",
    companyColor: "bg-red-600",
    batch: "2018",
    location: "Los Gatos, CA",
    skills: ["Python", "Machine Learning", "SQL"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 5,
    name: "Jessica Wu",
    initials: "JW",
    position: "DevOps Engineer",
    company: "Amazon",
    companyColor: "bg-orange-500",
    batch: "2019",
    location: "Seattle, WA",
    skills: ["AWS", "Docker", "Kubernetes"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 6,
    name: "Robert Kim",
    initials: "RK",
    position: "Frontend Developer",
    company: "Apple",
    companyColor: "bg-gray-800",
    batch: "2021",
    location: "Cupertino, CA",
    skills: ["Swift", "React", "iOS Development"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 7,
    name: "Lisa Martinez",
    initials: "LM",
    position: "Marketing Director",
    company: "Meta",
    companyColor: "bg-blue-500",
    batch: "2016",
    location: "Menlo Park, CA",
    skills: ["Digital Marketing", "Growth", "Analytics"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 8,
    name: "James Thompson",
    initials: "JT",
    position: "Financial Analyst",
    company: "Goldman Sachs",
    companyColor: "bg-gray-700",
    batch: "2020",
    location: "New York, NY",
    skills: ["Financial Modeling", "Risk Analysis", "Excel"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 9,
    name: "Anna Kowalski",
    initials: "AK",
    position: "Cybersecurity Specialist",
    company: "IBM",
    companyColor: "bg-blue-700",
    batch: "2019",
    location: "Austin, TX",
    skills: ["Penetration Testing", "Security Architecture", "Python"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 10,
    name: "Daniel Lee",
    initials: "DL",
    position: "Blockchain Developer",
    company: "Coinbase",
    companyColor: "bg-indigo-600",
    batch: "2018",
    location: "San Francisco, CA",
    skills: ["Solidity", "Web3", "Smart Contracts"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 11,
    name: "Rachel Green",
    initials: "RG",
    position: "AI Research Scientist",
    company: "OpenAI",
    companyColor: "bg-green-600",
    batch: "2017",
    location: "San Francisco, CA",
    skills: ["Deep Learning", "NLP", "PyTorch"],
    verified: true,
    avatar: "/placeholder.svg"
  },
  {
    id: 12,
    name: "Kevin Zhang",
    initials: "KZ",
    position: "Cloud Architect",
    company: "Salesforce",
    companyColor: "bg-cyan-500",
    batch: "2019",
    location: "San Francisco, CA",
    skills: ["Cloud Infrastructure", "Microservices", "API Design"],
    verified: true,
    avatar: "/placeholder.svg"
  }
]

const quickFilters = [
  "Microsoft", "Google", "Amazon", "Apple", "Meta", "Netflix",
  "2019", "2020", "2021", "Seattle", "San Francisco", "New York",
  "Product Manager", "Software Engineer", "Data Scientist", "UX Designer"
]

const AlumniSearch = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState(mockAlumni)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    setIsSearching(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (query.trim()) {
      const filtered = mockAlumni.filter(alumni =>
        alumni.name.toLowerCase().includes(query.toLowerCase()) ||
        alumni.company.toLowerCase().includes(query.toLowerCase()) ||
        alumni.position.toLowerCase().includes(query.toLowerCase()) ||
        alumni.location.toLowerCase().includes(query.toLowerCase()) ||
        alumni.skills.some(skill => skill.toLowerCase().includes(query.toLowerCase()))
      )
      setResults(filtered)
    } else {
      setResults(mockAlumni)
    }
    
    setIsSearching(false)
  }

  const handleQuickFilter = (filter: string) => {
    handleSearch(filter)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Smart Alumni Discovery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find the perfect alumni connection by searching through our comprehensive network. 
            Get instant results with AI-enhanced filtering and matching.
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Search alumni by company, role, skills... (e.g., 'Microsoft', 'Product Manager', 'React')"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-12 pr-16 py-6 text-lg rounded-full border-2 border-border/50 focus:border-primary"
            />
            <Button 
              size="sm" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full px-6"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {quickFilters.map((filter) => (
              <Badge
                key={filter}
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
                onClick={() => handleQuickFilter(filter)}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{results.length}</div>
            <div className="text-muted-foreground">Results Found</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-500 mb-2">10K+</div>
            <div className="text-muted-foreground">Total Alumni</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500 mb-2">95%</div>
            <div className="text-muted-foreground">Verified Profiles</div>
          </div>
        </div>

        {/* Loading State */}
        {isSearching && (
          <div className="text-center py-12">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-primary/10">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary mr-3"></div>
              <span className="text-primary font-medium">Searching with AI...</span>
            </div>
          </div>
        )}

        {/* Results Grid */}
        {!isSearching && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {results.map((alumni) => (
              <Card key={alumni.id} className="p-6 hover:shadow-lg transition-shadow border-border/50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={alumni.avatar} alt={alumni.name} />
                      <AvatarFallback className={`${alumni.companyColor} text-white font-semibold text-lg`}>
                        {alumni.initials}
                      </AvatarFallback>
                    </Avatar>
                    {alumni.verified && (
                      <CheckCircle className="absolute -top-1 -right-1 h-5 w-5 text-green-500 bg-background rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground truncate">{alumni.name}</h3>
                      {alumni.verified && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{alumni.position}</p>
                    <div className="flex items-center gap-1 text-sm">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className={`font-medium text-white px-2 py-1 rounded text-xs ${alumni.companyColor}`}>
                        {alumni.company}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Batch {alumni.batch}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{alumni.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {alumni.skills.slice(0, 3).map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {alumni.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{alumni.skills.length - 3}
                      </Badge>
                    )}
                  </div>

                  <Button className="w-full" size="sm">
                    Connect
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {!isSearching && results.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">No alumni found matching your search criteria.</div>
            <Button variant="outline" onClick={() => handleSearch("")}>
              Show All Alumni
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AlumniSearch