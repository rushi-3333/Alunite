import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { GraduationCap, Search, Users, BookOpen, Calendar, Trophy, Network, MessageSquare } from 'lucide-react'

const StudentDashboard = () => {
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
                Student Portal
              </h1>
              <p className="text-muted-foreground">Welcome back, {user?.user_metadata?.first_name || user?.email}</p>
            </div>
            <div className="flex items-center gap-4">
              <nav className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/students/search')}>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/students/events')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Events
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/students/profile')}>
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Profile
                </Button>
              </nav>
              <Button onClick={handleSignOut} variant="outline">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Student Profile Card */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Your Student Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">
                  {(user?.user_metadata?.first_name?.[0] || user?.email?.[0] || 'S').toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
                </h3>
                <p className="text-muted-foreground">{user?.email}</p>
                <Badge variant="secondary" className="mt-2">
                  <GraduationCap className="w-3 h-3 mr-1" />
                  Student
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">Student Resources</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Your Learning Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with alumni, explore career opportunities, and access exclusive student resources.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card 
              className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer"
              onClick={() => navigate('/alumni-search')}
            >
              <CardHeader>
                <Search className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Find Alumni</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Connect with alumni in your field of interest for mentorship and career guidance.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Search Alumni
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <BookOpen className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle>Study Groups</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Join study groups and collaborate with peers on academic projects.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Calendar className="w-8 h-8 text-green-500 mb-2" />
                <CardTitle>Campus Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Discover upcoming campus events, workshops, and networking opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Academic Progress */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="outline" className="mb-4">Academic Progress</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Your Achievements
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
                <CardTitle className="text-lg">GPA Tracker</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Monitor your academic performance and set goals for improvement.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Network className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle className="text-lg">Networking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Build professional connections with classmates and alumni.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <MessageSquare className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle className="text-lg">Mentorship</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get guidance from experienced alumni and faculty members.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Users className="w-8 h-8 text-emerald-500 mb-2" />
                <CardTitle className="text-lg">Career Center</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Access career services, internships, and job opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}

export default StudentDashboard