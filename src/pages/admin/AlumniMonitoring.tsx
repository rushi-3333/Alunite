import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import { Search, GraduationCap, Instagram, Twitter, Facebook, Linkedin, Phone, Mail } from 'lucide-react'
import { ConnectModal } from '@/components/ConnectModal'

const AlumniMonitoring = () => {
  const [alumni, setAlumni] = useState([])
  const [filteredAlumni, setFilteredAlumni] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedAlumni, setSelectedAlumni] = useState(null)
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchAlumni()
  }, [])

  useEffect(() => {
    filterAlumni()
  }, [alumni, searchTerm])

  const fetchAlumni = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'alumni')
        .order('graduation_year', { ascending: false })

      if (error) throw error
      setAlumni(data || [])
    } catch (error) {
      console.error('Error fetching alumni:', error)
      toast({
        title: "Error",
        description: "Failed to load alumni data",
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  const filterAlumni = () => {
    let filtered = alumni

    if (searchTerm) {
      filtered = filtered.filter(alum => 
        alum.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.current_company?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredAlumni(filtered)
  }

  const handleConnect = (alum) => {
    setSelectedAlumni(alum)
    setIsConnectModalOpen(true)
  }

  const AlumniCard = ({ alum }) => (
    <Card className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={alum.avatar_url} />
            <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
              {((alum.first_name?.[0] || '') + (alum.last_name?.[0] || '')).toUpperCase() || alum.email?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">
                {alum.first_name} {alum.last_name}
              </h3>
              <Badge variant="outline" className="flex items-center gap-1">
                <GraduationCap className="w-3 h-3" />
                Alumni
              </Badge>
            </div>
            
            <div className="space-y-1 text-sm text-muted-foreground mb-4">
              <p className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                {alum.email}
              </p>
              {alum.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {alum.phone}
                </p>
              )}
              {alum.graduation_year && (
                <p>Graduation: {alum.graduation_year}</p>
              )}
              {alum.department && (
                <p>Department: {alum.department}</p>
              )}
              {alum.current_company && (
                <p>Company: {alum.current_company}</p>
              )}
              {alum.job_role && (
                <p>Role: {alum.job_role}</p>
              )}
            </div>

            {alum.bio && (
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {alum.bio}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {alum.instagram_link && (
                  <a href={alum.instagram_link} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-4 h-4 text-pink-600 hover:text-pink-700" />
                  </a>
                )}
                {alum.twitter_link && (
                  <a href={alum.twitter_link} target="_blank" rel="noopener noreferrer">
                    <Twitter className="w-4 h-4 text-blue-500 hover:text-blue-600" />
                  </a>
                )}
                {alum.facebook_link && (
                  <a href={alum.facebook_link} target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-4 h-4 text-blue-600 hover:text-blue-700" />
                  </a>
                )}
                {alum.linkedin_link && (
                  <a href={alum.linkedin_link} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 text-blue-700 hover:text-blue-800" />
                  </a>
                )}
              </div>
              <Button size="sm" onClick={() => handleConnect(alum)}>
                Connect
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (loading) return <div className="flex items-center justify-center h-64">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Alumni Monitoring
          </h1>
        </div>

        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search alumni by name, email, department, or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{filteredAlumni.length}</div>
            <div className="text-sm text-muted-foreground">Total Alumni</div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlumni.map((alum) => (
            <AlumniCard key={alum.id} alum={alum} />
          ))}
        </div>

        {filteredAlumni.length === 0 && (
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No alumni found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {selectedAlumni && (
        <ConnectModal 
          isOpen={isConnectModalOpen}
          onClose={() => setIsConnectModalOpen(false)}
          user={selectedAlumni}
        />
      )}
    </div>
  )
}

export default AlumniMonitoring
