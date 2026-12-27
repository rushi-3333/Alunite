import {supabase} from '@/integrations/supabase/client'
import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, Users, BarChart3, Settings, Database, UserCheck, FileText, AlertTriangle, GraduationCap, BookOpen, Calendar } from 'lucide-react'
import { NotificationBell } from '@/components/NotificationBell'

const AdminDashboard = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [counts,setCounts]=React.useState<number[]>([])
  React.useEffect(()=>{
    const roles=["all","student","faculty","alumni"]
    Promise.all(roles.map(async role=>{
      const query=supabase.from("profiles").select("id",{head:true,count:"exact"})
      const {count}=await (role==="all"?query:query.eq("role",role))
      return count
    })).then(setCounts)
  },[])

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple/5 to-teal/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-3 items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple to-teal bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground break-all">Welcome, {user?.user_metadata?.first_name || user?.email}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <nav className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/admin/profile')}>
                  <Shield className="w-4 h-4 mr-2" />
                  Profile
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/admin/user-management')}>
                  <Users className="w-4 h-4 mr-2" />
                  User Management
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/admin/event-management')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Events
                </Button>
              </nav>
              <NotificationBell />
              <Button onClick={handleSignOut} variant="outline">
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Admin Profile Card */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm border-purple/20 shadow-ai">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Administrator Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
                </h3>
                <p className="text-muted-foreground">{user?.email}</p>
                <Badge variant="secondary" className="mt-2">
                  <Shield className="w-3 h-3 mr-1" />
                  Administrator
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Overview */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">System Management</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple to-teal bg-clip-text text-transparent">
              Platform Overview
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Monitor system health, manage users, and oversee platform operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <Users className="w-8 h-8 text-primary" />
                  <Badge variant="outline">{counts[0]??"–"}</Badge>
                </div>
                <CardTitle className="text-lg">Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Active users across all roles
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <UserCheck className="w-8 h-8 text-blue-500" />
                  <Badge variant="outline">{counts[1]??"–"}</Badge>
                </div>
                <CardTitle className="text-lg">Students</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Registered student accounts
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <FileText className="w-8 h-8 text-green-500" />
                  <Badge variant="outline">{counts[2]??"–"}</Badge>
                </div>
                <CardTitle className="text-lg">Faculty</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Active faculty members
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <AlertTriangle className="w-8 h-8 text-orange-500" />
                  <Badge variant="outline">{counts[3]??"–"}</Badge>
                </div>
                <CardTitle className="text-lg">Alumni</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Awaiting approval
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Admin Tools */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <Badge variant="outline" className="mb-4">Administrative Tools</Badge>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-teal to-purple bg-clip-text text-transparent">
              Management Center
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/profile')}>
              <CardHeader>
                <Shield className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Admin Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Manage your admin profile, upload photo, add achievements.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Manage Profile
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/user-management')}>
              <CardHeader>
                <Users className="w-8 h-8 text-blue-500 mb-2" />
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Search and manage all users - students, faculty, alumni, and admins.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Manage Users
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/faculty-monitoring')}>
              <CardHeader>
                <BookOpen className="w-8 h-8 text-green-500 mb-2" />
                <CardTitle>Faculty Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Search, view, add/remove faculty members and connect with them.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Monitor Faculty
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/alumni-monitoring')}>
              <CardHeader>
                <GraduationCap className="w-8 h-8 text-purple-500 mb-2" />
                <CardTitle>Alumni Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Search and connect with alumni, view their profiles and achievements.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Monitor Alumni
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/student-monitoring')}>
              <CardHeader>
                <UserCheck className="w-8 h-8 text-yellow-500 mb-2" />
                <CardTitle>Student Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Search and manage current students, view profiles and connect.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Monitor Students
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/event-management')}>
              <CardHeader>
                <Calendar className="w-8 h-8 text-orange-500 mb-2" />
                <CardTitle>Event Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Create and manage events, workshops, and webinars for the community.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Manage Events
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm cursor-pointer" onClick={() => navigate('/admin/post-job')}>
              <CardHeader>
                <GraduationCap className="w-8 h-8 text-teal-500 mb-2" />
                <CardTitle>Job Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Post job opportunities and internships for students and alumni.
                </p>
                <Button className="mt-4 w-full" size="sm">
                  Manage Jobs
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminDashboard