import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Briefcase, 
  Calendar, 
  Users, 
  TrendingUp, 
  Award,
  FileText,
  LogOut,
  UserCircle
} from 'lucide-react'
import { NotificationBell } from '@/components/NotificationBell'

const AlumniDashboard = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/login')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const dashboardFeatures = [
    {
      title: 'Post Jobs',
      description: 'Share job opportunities with the community',
      icon: Briefcase,
      path: '/alumni/post-job',
      color: 'text-blue-500'
    },
    {
      title: 'Manage Events',
      description: 'Create and manage alumni events',
      icon: Calendar,
      path: '/alumni/events',
      color: 'text-purple-500'
    },
    {
      title: 'My Profile',
      description: 'View and edit your profile information',
      icon: UserCircle,
      path: '/alumni/profile',
      color: 'text-green-500'
    },
    {
      title: 'Alumni Network',
      description: 'Connect with fellow alumni',
      icon: Users,
      path: '/alumni-search',
      color: 'text-orange-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-teal/5 to-secondary/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-teal to-accent bg-clip-text text-transparent">
                Alumni Dashboard
              </h1>
              <p className="text-muted-foreground">
                Welcome back, {user?.user_metadata?.first_name || user?.email}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <NotificationBell />
              <Button onClick={handleSignOut} variant="outline" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Card */}
        <Card className="mb-8 bg-gradient-to-r from-teal/10 via-accent/10 to-emerald/10 border-teal/20 shadow-medium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              Alumni Portal
            </CardTitle>
            <CardDescription>
              Use your platform to inspire, connect, and give back to the community
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Your Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-2xl font-bold">Active</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Contributing to the community</p>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Role</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span className="text-2xl font-bold">Alumni</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Full platform access</p>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span className="text-2xl font-bold">Verified</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Trusted member</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardFeatures.map((feature) => (
            <Card
              key={feature.path}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm hover:border-teal/50"
              onClick={() => navigate(feature.path)}
            >
              <CardHeader>
                <feature.icon className={`w-10 h-10 ${feature.color} mb-3 group-hover:scale-110 transition-transform`} />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" className="w-full">
                  Access
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Information Section */}
        <Card className="mt-8 bg-card/80 backdrop-blur-sm border-teal/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Alumni Responsibilities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-teal mt-1">•</span>
                <span>Post relevant job opportunities to help students and fellow alumni</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal mt-1">•</span>
                <span>Create and manage events to foster community engagement</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal mt-1">•</span>
                <span>Share your achievements and inspire the next generation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal mt-1">•</span>
                <span>Mentor students and provide career guidance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal mt-1">•</span>
                <span>Maintain professional and respectful communication</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AlumniDashboard
