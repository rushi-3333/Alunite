import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Users, Calendar, BarChart3, MessageSquare, FileText, Settings, Award } from 'lucide-react'
import { NotificationBell } from '@/components/NotificationBell'

const FacultyDashboard = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                Faculty Portal
              </h1>
              <p className="text-muted-foreground break-all">Welcome, Professor {user?.user_metadata?.first_name || user?.email}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <NotificationBell />
              <Button onClick={handleSignOut} variant="outline">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Faculty Profile Card */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm border-accent/20 shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Faculty Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">
                  {(user?.user_metadata?.first_name?.[0] || user?.email?.[0] || 'F').toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  Prof. {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
                </h3>
                <p className="text-muted-foreground">{user?.email}</p>
                <Badge variant="secondary" className="mt-2">
                  <BookOpen className="w-3 h-3 mr-1" />
                  Faculty
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course Management */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">Teaching Tools</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Course Management
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Manage your courses, track student progress, and connect with the academic community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>My Students</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  View and manage your student roster, track attendance and performance.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  View Students
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Calendar className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle>Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Manage your class schedule, office hours, and academic calendar.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <BarChart3 className="w-8 h-8 text-green-500 mb-2" />
                <CardTitle>Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track course performance, student engagement, and academic outcomes.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Faculty Resources */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="outline" className="mb-4">Academic Resources</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Faculty Tools
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <FileText className="w-8 h-8 text-yellow-500 mb-2" />
                <CardTitle className="text-lg">Research Papers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Manage your publications, research projects, and academic papers.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <MessageSquare className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle className="text-lg">Alumni Network</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Connect with former students and track their career progress.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Award className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Track your academic achievements, awards, and recognitions.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <Settings className="w-8 h-8 text-emerald-500 mb-2" />
                <CardTitle className="text-lg">Course Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Configure course settings, grading policies, and curriculum.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}

export default FacultyDashboard