import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import { Search, BookOpen, Instagram, Twitter, Facebook, Linkedin, Phone, Mail, Minus } from 'lucide-react'
import { ConnectModal } from '@/components/ConnectModal'

const FacultyMonitoring = () => {
  const [faculty, setFaculty] = useState([])
  const [filteredFaculty, setFilteredFaculty] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedFaculty, setSelectedFaculty] = useState(null)
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchFaculty()
  }, [])

  useEffect(() => {
    filterFaculty()
  }, [faculty, searchTerm])

  const fetchFaculty = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'faculty')
        .order('created_at', { ascending: false })

      if (error) throw error
      setFaculty(data || [])
    } catch (error) {
      console.error('Error fetching faculty:', error)
      toast({
        title: "Error",
        description: "Failed to load faculty data",
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  const filterFaculty = () => {
    let filtered = faculty

    if (searchTerm) {
      filtered = filtered.filter(member => 
        member.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.department?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredFaculty(filtered)
  }

  const handleConnect = (faculty) => {
    setSelectedFaculty(faculty)
    setIsConnectModalOpen(true)
  }

  const handleRemoveFaculty = async (facultyId) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role: 'user' })
        .eq('id', facultyId)

      if (error) throw error

      toast({
        title: "Faculty Removed",
        description: "Faculty member has been removed successfully",
      })
      fetchFaculty()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove faculty member",
        variant: "destructive",
      })
    }
  }

  const FacultyCard = ({ member }) => (
    <Card className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={member.avatar_url} />
            <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
              {((member.first_name?.[0] || '') + (member.last_name?.[0] || '')).toUpperCase() || member.email?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">
                {member.first_name} {member.last_name}
              </h3>
              <Badge variant="default" className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                Faculty
              </Badge>
            </div>
            
            <div className="space-y-1 text-sm text-muted-foreground mb-4">
              <p className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                {member.email}
              </p>
              {member.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {member.phone}
                </p>
              )}
              {member.department && (
                <p>Department: {member.department}</p>
              )}
            </div>

            {member.bio && (
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {member.bio}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {member.instagram_link && (
                  <a href={member.instagram_link} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-4 h-4 text-pink-600 hover:text-pink-700" />
                  </a>
                )}
                {member.twitter_link && (
                  <a href={member.twitter_link} target="_blank" rel="noopener noreferrer">
                    <Twitter className="w-4 h-4 text-blue-500 hover:text-blue-600" />
                  </a>
                )}
                {member.facebook_link && (
                  <a href={member.facebook_link} target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-4 h-4 text-blue-600 hover:text-blue-700" />
                  </a>
                )}
                {member.linkedin_link && (
                  <a href={member.linkedin_link} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 text-blue-700 hover:text-blue-800" />
                  </a>
                )}
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleConnect(member)}>
                  Connect
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleRemoveFaculty(member.id)}>
                  <Minus className="w-3 h-3" />
                </Button>
              </div>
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
          <BookOpen className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Faculty Monitoring
          </h1>
        </div>

        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search faculty by name, email, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{filteredFaculty.length}</div>
            <div className="text-sm text-muted-foreground">Total Faculty Members</div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFaculty.map((member) => (
            <FacultyCard key={member.id} member={member} />
          ))}
        </div>

        {filteredFaculty.length === 0 && (
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No faculty found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {selectedFaculty && (
        <ConnectModal 
          isOpen={isConnectModalOpen}
          onClose={() => setIsConnectModalOpen(false)}
          user={selectedFaculty}
        />
      )}
    </div>
  )
}

export default FacultyMonitoring
