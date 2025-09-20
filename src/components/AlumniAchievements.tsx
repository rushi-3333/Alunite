import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { supabase } from '@/integrations/supabase/client'
import { Award, GraduationCap, Building2, Lightbulb } from 'lucide-react'

const AlumniAchievements = () => {
  const [alumniWithAchievements, setAlumniWithAchievements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAlumniAchievements()
  }, [])

  const fetchAlumniAchievements = async () => {
    try {
      // Fetch alumni profiles with their achievements
      const { data: achievements, error: achievementsError } = await supabase
        .from('achievements')
        .select(`
          *,
          profiles!inner(
            id,
            first_name,
            last_name,
            avatar_url,
            current_company,
            job_role,
            graduation_year,
            role
          )
        `)
        .eq('profiles.role', 'alumni')
        .order('date_achieved', { ascending: false })
        .limit(8)

      if (achievementsError) throw achievementsError

      // Group achievements by alumni
      const alumniMap = new Map()
      achievements?.forEach(achievement => {
        const alumni = achievement.profiles
        if (!alumniMap.has(alumni.id)) {
          alumniMap.set(alumni.id, {
            ...alumni,
            achievements: []
          })
        }
        alumniMap.get(alumni.id).achievements.push(achievement)
      })

      setAlumniWithAchievements(Array.from(alumniMap.values()))
    } catch (error) {
      console.error('Error fetching alumni achievements:', error)
    }
    setLoading(false)
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'innovation': return <Lightbulb className="w-4 h-4" />
      case 'professional': return <Building2 className="w-4 h-4" />
      case 'academic': return <GraduationCap className="w-4 h-4" />
      default: return <Award className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'innovation': return 'bg-yellow-500/10 text-yellow-700 border-yellow-200'
      case 'professional': return 'bg-blue-500/10 text-blue-700 border-blue-200'
      case 'academic': return 'bg-green-500/10 text-green-700 border-green-200'
      default: return 'bg-purple-500/10 text-purple-700 border-purple-200'
    }
  }

  if (loading) return <div className="flex justify-center py-8">Loading...</div>

  return (
    <section className="py-16 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Alumni Excellence</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Innovation & Achievements
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrating the remarkable achievements and innovative contributions of our alumni
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {alumniWithAchievements.map((alumni) => (
            <Card key={alumni.id} className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={alumni.avatar_url} />
                    <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-primary-foreground text-sm">
                      {((alumni.first_name?.[0] || '') + (alumni.last_name?.[0] || '')).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">
                      {alumni.first_name} {alumni.last_name}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {alumni.job_role} {alumni.current_company && `at ${alumni.current_company}`}
                    </p>
                    {alumni.graduation_year && (
                      <p className="text-xs text-muted-foreground">Class of {alumni.graduation_year}</p>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {alumni.achievements.slice(0, 2).map((achievement) => (
                    <div key={achievement.id} className="group-hover:scale-[1.02] transition-transform">
                      <div className="flex items-start gap-2 mb-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getCategoryColor(achievement.category)}`}
                        >
                          {getCategoryIcon(achievement.category)}
                          <span className="ml-1 capitalize">{achievement.category}</span>
                        </Badge>
                      </div>
                      <h4 className="font-medium text-sm mb-1 line-clamp-2">
                        {achievement.title}
                      </h4>
                      {achievement.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {achievement.description}
                        </p>
                      )}
                    </div>
                  ))}
                  {alumni.achievements.length > 2 && (
                    <p className="text-xs text-muted-foreground font-medium">
                      +{alumni.achievements.length - 2} more achievements
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {alumniWithAchievements.length === 0 && (
          <div className="text-center py-12">
            <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No achievements yet</h3>
            <p className="text-muted-foreground">
              Alumni achievements will be displayed here once they are added.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default AlumniAchievements