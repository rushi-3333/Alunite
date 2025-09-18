import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { supabase } from '@/integrations/supabase/client'
import { UserCheck, Save, Award, Building, Calendar } from 'lucide-react'

const AlumniProfile = () => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [profile, setProfile] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    bio: '',
    instagram_link: '',
    twitter_link: '',
    facebook_link: '',
    department: '',
    graduation_year: '',
    current_company: '',
    job_role: ''
  })
  const [achievements, setAchievements] = useState([])
  const [newAchievement, setNewAchievement] = useState({ title: '', description: '', category: 'professional' })
  const [profileLastUpdated, setProfileLastUpdated] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchProfile()
      fetchAchievements()
    }
  }, [user])

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) throw error
      if (data) {
        setProfile({
          ...data,
          graduation_year: data.graduation_year?.toString() || ''
        })
        setProfileLastUpdated(data.profile_last_updated)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
    setLoading(false)
  }

  const fetchAchievements = async () => {
    try {
      const { data, error } = await supabase
        .from('achievements')
        .select('*')
        .eq('user_id', user.id)
        .order('date_achieved', { ascending: false })

      if (error) throw error
      setAchievements(data || [])
    } catch (error) {
      console.error('Error fetching achievements:', error)
    }
  }

  const handleUpdateProfile = async () => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...profile,
          graduation_year: profile.graduation_year ? parseInt(profile.graduation_year) : null,
          profile_last_updated: new Date().toISOString()
        })
        .eq('id', user.id)

      if (error) throw error

      setProfileLastUpdated(new Date().toISOString())
      toast({
        title: "Profile updated successfully",
        description: "Your alumni profile has been saved.",
      })
    } catch (error) {
      toast({
        title: "Error updating profile",
        description: error.message,
        variant: "destructive",
      })
    }
  }

  const handleAddAchievement = async () => {
    if (!newAchievement.title) return

    try {
      const { error } = await supabase
        .from('achievements')
        .insert([{ ...newAchievement, user_id: user.id, date_achieved: new Date().toISOString().split('T')[0] }])

      if (error) throw error

      setNewAchievement({ title: '', description: '', category: 'professional' })
      fetchAchievements()
      toast({
        title: "Achievement added",
        description: "Your achievement has been added successfully.",
      })
    } catch (error) {
      toast({
        title: "Error adding achievement",
        description: error.message,
        variant: "destructive",
      })
    }
  }

  const getUpdateStatus = () => {
    if (!profileLastUpdated) return { color: 'destructive', text: 'Never updated' }
    
    const lastUpdate = new Date(profileLastUpdated)
    const now = new Date()
    const daysDiff = Math.floor((now.getTime() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysDiff > 180) return { color: 'destructive' as const, text: `${daysDiff} days ago - Update required!` }
    if (daysDiff > 150) return { color: 'outline' as const, text: `${daysDiff} days ago - Update soon` }
    return { color: 'secondary' as const, text: `${daysDiff} days ago` }
  }

  if (loading) return <div className="flex items-center justify-center h-64">Loading...</div>

  const updateStatus = getUpdateStatus()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <UserCheck className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Alumni Profile Management
          </h1>
        </div>

        {/* Update Status Alert */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-1">Profile Update Status</h3>
                <p className="text-sm text-muted-foreground">
                  Alumni profiles should be updated every 6 months to keep information current.
                </p>
              </div>
              <Badge variant={updateStatus.color as "default" | "destructive" | "outline" | "secondary"}>
                <Calendar className="w-3 h-3 mr-1" />
                Last updated: {updateStatus.text}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5" />
                  Alumni Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="first_name">First Name</Label>
                    <Input
                      id="first_name"
                      value={profile.first_name}
                      onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="last_name">Last Name</Label>
                    <Input
                      id="last_name"
                      value={profile.last_name}
                      onChange={(e) => setProfile({ ...profile, last_name: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profile.phone || ''}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Input
                      id="department"
                      value={profile.department || ''}
                      onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="graduation_year">Graduation Year</Label>
                    <Input
                      id="graduation_year"
                      type="number"
                      value={profile.graduation_year || ''}
                      onChange={(e) => setProfile({ ...profile, graduation_year: e.target.value })}
                      placeholder="2020"
                    />
                  </div>
                  <div>
                    <Label htmlFor="current_company">Current Company</Label>
                    <Input
                      id="current_company"
                      value={profile.current_company || ''}
                      onChange={(e) => setProfile({ ...profile, current_company: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="job_role">Current Job Role</Label>
                  <Input
                    id="job_role"
                    value={profile.job_role || ''}
                    onChange={(e) => setProfile({ ...profile, job_role: e.target.value })}
                    placeholder="Software Engineer, Product Manager, etc."
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Professional Bio</Label>
                  <Textarea
                    id="bio"
                    rows={3}
                    value={profile.bio || ''}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    placeholder="Tell other alumni about your professional journey..."
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Social Media & Contact</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="instagram">Instagram</Label>
                      <Input
                        id="instagram"
                        placeholder="https://instagram.com/..."
                        value={profile.instagram_link || ''}
                        onChange={(e) => setProfile({ ...profile, instagram_link: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="twitter">Twitter</Label>
                      <Input
                        id="twitter"
                        placeholder="https://twitter.com/..."
                        value={profile.twitter_link || ''}
                        onChange={(e) => setProfile({ ...profile, twitter_link: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="facebook">Facebook</Label>
                      <Input
                        id="facebook"
                        placeholder="https://facebook.com/..."
                        value={profile.facebook_link || ''}
                        onChange={(e) => setProfile({ ...profile, facebook_link: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <Button onClick={handleUpdateProfile} className="w-full">
                  <Save className="w-4 h-4 mr-2" />
                  Update Alumni Profile
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Achievements & Career Section */}
          <div className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Career Highlights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Current Company</Label>
                    <p className="text-lg font-semibold">{profile.current_company || 'Not specified'}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Current Role</Label>
                    <p className="text-lg font-semibold">{profile.job_role || 'Not specified'}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Graduation Year</Label>
                    <p className="text-lg font-semibold">{profile.graduation_year || 'Not specified'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Input
                    placeholder="Achievement title"
                    value={newAchievement.title}
                    onChange={(e) => setNewAchievement({ ...newAchievement, title: e.target.value })}
                  />
                  <Textarea
                    placeholder="Description"
                    rows={2}
                    value={newAchievement.description}
                    onChange={(e) => setNewAchievement({ ...newAchievement, description: e.target.value })}
                  />
                  <Button onClick={handleAddAchievement} size="sm" className="w-full">
                    Add Achievement
                  </Button>
                </div>

                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {achievement.category}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlumniProfile