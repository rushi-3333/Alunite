import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Search, Zap, Shield, BookOpen, Network, MessageSquare, TrendingUp } from 'lucide-react'
import FeatureGrid from '@/components/FeatureGrid'
import RoleCards from '@/components/RoleCards'
import AluminiconutSection from '@/components/AluminiconutSection'
import TestimonialSection from '@/components/TestimonialSection'
import AboutSection from '@/components/AboutSection'

const Dashboard = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Welcome to AlumniConnect
              </h1>
              <p className="text-muted-foreground">Hello, {user?.user_metadata?.first_name || user?.email}</p>
            </div>
            <Button onClick={handleSignOut} variant="outline">
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* User Info Card */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Your Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">
                  {(user?.user_metadata?.first_name?.[0] || user?.email?.[0] || 'U').toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
                </h3>
                <p className="text-muted-foreground">{user?.email}</p>
                {user?.user_metadata?.role && (
                  <Badge variant="secondary" className="mt-2">
                    {user.user_metadata.role}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Smart Alumni Discovery Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">AI-Powered Discovery</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Smart Alumni Discovery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with alumni through intelligent matching based on interests, location, career path, and shared experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card 
              className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/alumni-search')}
            >
              <CardHeader>
                <Search className="w-8 h-8 text-primary mb-2" />
                <CardTitle>AI-Powered Search</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Find alumni using natural language queries. Search by interests, companies, skills, or life experiences.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Start Searching
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Network className="w-8 h-8 text-accent mb-2" />
                <CardTitle>Smart Matching</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our algorithm suggests meaningful connections based on career goals, shared interests, and mutual connections.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <MessageSquare className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle>Conversation Starters</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get AI-generated conversation starters based on shared experiences and common ground.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Powerful Features Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="outline" className="mb-4">Advanced Platform</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to enhance your alumni experience and professional growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Shield className="w-8 h-8 text-emerald-500 mb-2" />
                <CardTitle className="text-lg">Privacy Control</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Granular privacy settings to control who can see your information and how you're discovered.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <BookOpen className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle className="text-lg">Mentorship Hub</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Connect with mentors or become one. Structured programs for knowledge sharing and career guidance.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle className="text-lg">Career Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Industry trends, job opportunities, and career path analysis based on alumni success stories.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Zap className="w-8 h-8 text-yellow-500 mb-2" />
                <CardTitle className="text-lg">Event Platform</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Discover and host alumni events. Virtual meetups, networking sessions, and reunion planning.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Feature Grid */}
        <FeatureGrid />
        
        {/* Moved content from home page */}
        <RoleCards />
        <AluminiconutSection />
        <TestimonialSection />
        <AboutSection />
      </div>
    </div>
  )
}

export default Dashboard