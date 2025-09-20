import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/integrations/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { User, Mail, Phone, MapPin, Calendar, Trophy, Save, Upload, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { format, differenceInDays } from 'date-fns'

interface Profile {
  id: string
  first_name: string
  last_name: string
  email: string
  phone_number?: string
  bio?: string
  department?: string
  year_of_study?: string
  roll_number?: string
  graduation_year?: number
  avatar_url?: string
  instagram?: string
  twitter?: string
  facebook?: string
  updated_at: string
}

interface Achievement {
  id: string
  title: string
  description: string
  date_achieved: string
  category: string
}

const StudentProfile = () => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [newAchievement, setNewAchievement] = useState({
    title: '',
    description: '',
    date_achieved: '',
    category: 'academic'
  })

  useEffect(() => {
    fetchProfile()
    fetchAchievements()
  }, [user])

  const fetchProfile = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      
      if (data) {
        setProfile(data)
      } else {
        // Create profile if it doesn't exist
        const newProfile = {
          id: user.id,
          email: user.email || '',
          first_name: user.user_metadata?.first_name || '',
          last_name: user.user_metadata?.last_name || '',
          role: 'student',
          updated_at: new Date().toISOString()
        }
        
        const { data: createdProfile, error: createError } = await supabase
          .from('profiles')
          .insert([newProfile])
          .select()
          .single()

        if (createError) throw createError
        setProfile(createdProfile)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
      toast({
        title: "Error",
        description: "Failed to load profile",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchAchievements = async () => {
    if (!user) return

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

  const handleSaveProfile = async () => {
    if (!profile || !user) return

    setSaving(true)
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...profile,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id)

      if (error) throw error

      setIsEditing(false)
      toast({
        title: "Success",
        description: "Profile updated successfully"
      })
    } catch (error) {
      console.error('Error updating profile:', error)
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive"
      })
    } finally {
      setSaving(false)
    }
  }

  const handleAddAchievement = async () => {
    if (!newAchievement.title || !newAchievement.date_achieved || !user) return

    try {
      const { data, error } = await supabase
        .from('achievements')
        .insert([{
          ...newAchievement,
          user_id: user.id
        }])
        .select()
        .single()

      if (error) throw error

      setAchievements([data, ...achievements])
      setNewAchievement({
        title: '',
        description: '',
        date_achieved: '',
        category: 'academic'
      })

      toast({
        title: "Success",
        description: "Achievement added successfully"
      })
    } catch (error) {
      console.error('Error adding achievement:', error)
      toast({
        title: "Error",
        description: "Failed to add achievement",
        variant: "destructive"
      })
    }
  }

  const daysSinceUpdate = profile ? differenceInDays(new Date(), new Date(profile.updated_at)) : 0
  const needsUpdate = daysSinceUpdate > 30

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Student Profile
              </h1>
              <p className="text-muted-foreground">Manage your profile and achievements</p>
            </div>
            <Link to="/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Update Alert */}
        {needsUpdate && (
          <Card className="mb-6 border-orange-200 bg-orange-50 dark:bg-orange-950/20 dark:border-orange-800">
            <CardContent className="flex items-center gap-3 pt-6">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              <div>
                <h3 className="font-semibold text-orange-800 dark:text-orange-200">
                  Profile Update Required
                </h3>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  Your profile hasn't been updated in {daysSinceUpdate} days. Please update your information.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Personal Information
                </CardTitle>
                <Button
                  variant={isEditing ? "secondary" : "outline"}
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={profile?.avatar_url} />
                    <AvatarFallback className="text-2xl">
                      {profile?.first_name?.[0]?.toUpperCase() || 'S'}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Photo
                    </Button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">First Name</label>
                    <Input
                      value={profile?.first_name || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, first_name: e.target.value} : null)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Last Name</label>
                    <Input
                      value={profile?.last_name || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, last_name: e.target.value} : null)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Email</label>
                    <Input
                      value={profile?.email || ''}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Phone Number</label>
                    <Input
                      value={profile?.phone_number || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, phone_number: e.target.value} : null)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Department</label>
                    <Input
                      value={profile?.department || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, department: e.target.value} : null)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Year of Study</label>
                    <Input
                      value={profile?.year_of_study || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, year_of_study: e.target.value} : null)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Roll Number</label>
                    <Input
                      value={profile?.roll_number || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, roll_number: e.target.value} : null)}
                      disabled={!isEditing}
                      placeholder="Enter your roll number"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Bio</label>
                  <Textarea
                    value={profile?.bio || ''}
                    onChange={(e) => setProfile(prev => prev ? {...prev, bio: e.target.value} : null)}
                    disabled={!isEditing}
                    placeholder="Tell others about yourself..."
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Instagram</label>
                    <Input
                      value={profile?.instagram || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, instagram: e.target.value} : null)}
                      disabled={!isEditing}
                      placeholder="https://instagram.com/username"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Twitter</label>
                    <Input
                      value={profile?.twitter || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, twitter: e.target.value} : null)}
                      disabled={!isEditing}
                      placeholder="https://twitter.com/username"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Facebook</label>
                    <Input
                      value={profile?.facebook || ''}
                      onChange={(e) => setProfile(prev => prev ? {...prev, facebook: e.target.value} : null)}
                      disabled={!isEditing}
                      placeholder="https://facebook.com/username"
                    />
                  </div>
                </div>

                {isEditing && (
                  <Button onClick={handleSaveProfile} disabled={saving} className="w-full">
                    <Save className="w-4 h-4 mr-2" />
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Add Achievement */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Add New Achievement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Title</label>
                    <Input
                      value={newAchievement.title}
                      onChange={(e) => setNewAchievement(prev => ({...prev, title: e.target.value}))}
                      placeholder="Achievement title"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Date</label>
                    <Input
                      type="date"
                      value={newAchievement.date_achieved}
                      onChange={(e) => setNewAchievement(prev => ({...prev, date_achieved: e.target.value}))}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Description</label>
                  <Textarea
                    value={newAchievement.description}
                    onChange={(e) => setNewAchievement(prev => ({...prev, description: e.target.value}))}
                    placeholder="Describe your achievement..."
                    rows={2}
                  />
                </div>
                <Button onClick={handleAddAchievement} disabled={!newAchievement.title}>
                  Add Achievement
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Achievements Sidebar */}
          <div className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Achievements ({achievements.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {achievements.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No achievements yet. Add your first achievement!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {achievements.map((achievement) => (
                      <div key={achievement.id} className="border-l-2 border-primary pl-4 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-xs">
                            {achievement.category}
                          </Badge>
                        </div>
                        <h4 className="font-semibold text-sm">{achievement.title}</h4>
                        <p className="text-xs text-muted-foreground mb-1">
                          {achievement.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(achievement.date_achieved), 'MMM dd, yyyy')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Profile Stats */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Profile Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Last Updated</span>
                  <span className="text-sm font-medium">
                    {profile ? format(new Date(profile.updated_at), 'MMM dd, yyyy') : 'Never'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Days Since Update</span>
                  <Badge variant={needsUpdate ? "destructive" : "secondary"}>
                    {daysSinceUpdate} days
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentProfile