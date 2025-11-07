import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import { Search, UserCheck, Instagram, Twitter, Facebook, Linkedin, Phone, Mail } from 'lucide-react'
import { ConnectModal } from '@/components/ConnectModal'

const StudentMonitoring = () => {
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchStudents()
  }, [])

  useEffect(() => {
    filterStudents()
  }, [students, searchTerm])

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'student')
        .order('created_at', { ascending: false })

      if (error) throw error
      setStudents(data || [])
    } catch (error) {
      console.error('Error fetching students:', error)
      toast({
        title: "Error",
        description: "Failed to load student data",
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  const filterStudents = () => {
    let filtered = students

    if (searchTerm) {
      filtered = filtered.filter(student => 
        student.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.department?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredStudents(filtered)
  }

  const handleConnect = (student) => {
    setSelectedStudent(student)
    setIsConnectModalOpen(true)
  }

  const StudentCard = ({ student }) => (
    <Card className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={student.avatar_url} />
            <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
              {((student.first_name?.[0] || '') + (student.last_name?.[0] || '')).toUpperCase() || student.email?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">
                {student.first_name} {student.last_name}
              </h3>
              <Badge variant="secondary" className="flex items-center gap-1">
                <UserCheck className="w-3 h-3" />
                Student
              </Badge>
            </div>
            
            <div className="space-y-1 text-sm text-muted-foreground mb-4">
              <p className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                {student.email}
              </p>
              {student.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {student.phone}
                </p>
              )}
              {student.department && (
                <p>Department: {student.department}</p>
              )}
              {student.roll_number && (
                <p>Roll Number: {student.roll_number}</p>
              )}
              {student.graduation_year && (
                <p>Expected Graduation: {student.graduation_year}</p>
              )}
            </div>

            {student.bio && (
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {student.bio}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {student.instagram_link && (
                  <a href={student.instagram_link} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-4 h-4 text-pink-600 hover:text-pink-700" />
                  </a>
                )}
                {student.twitter_link && (
                  <a href={student.twitter_link} target="_blank" rel="noopener noreferrer">
                    <Twitter className="w-4 h-4 text-blue-500 hover:text-blue-600" />
                  </a>
                )}
                {student.facebook_link && (
                  <a href={student.facebook_link} target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-4 h-4 text-blue-600 hover:text-blue-700" />
                  </a>
                )}
                {student.linkedin_link && (
                  <a href={student.linkedin_link} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 text-blue-700 hover:text-blue-800" />
                  </a>
                )}
              </div>
              <Button size="sm" onClick={() => handleConnect(student)}>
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
          <UserCheck className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Student Monitoring
          </h1>
        </div>

        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search students by name, email, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{filteredStudents.length}</div>
            <div className="text-sm text-muted-foreground">Total Students</div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <UserCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No students found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {selectedStudent && (
        <ConnectModal 
          isOpen={isConnectModalOpen}
          onClose={() => setIsConnectModalOpen(false)}
          user={selectedStudent}
        />
      )}
    </div>
  )
}

export default StudentMonitoring
