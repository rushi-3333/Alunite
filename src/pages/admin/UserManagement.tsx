import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { supabase } from '@/integrations/supabase/client'
import { Search, Users, UserCheck, GraduationCap, BookOpen, Instagram, Twitter, Facebook, Phone, Mail } from 'lucide-react'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, selectedRole])

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setUsers(data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
    }
    setLoading(false)
  }

  const filterUsers = () => {
    let filtered = users

    if (selectedRole !== 'all') {
      filtered = filtered.filter(user => user.role === selectedRole)
    }

    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.department?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredUsers(filtered)
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <Users className="w-4 h-4" />
      case 'faculty': return <BookOpen className="w-4 h-4" />
      case 'student': return <GraduationCap className="w-4 h-4" />
      case 'alumni': return <UserCheck className="w-4 h-4" />
      default: return <Users className="w-4 h-4" />
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'destructive'
      case 'faculty': return 'default'
      case 'student': return 'secondary'
      case 'alumni': return 'outline'
      default: return 'outline'
    }
  }

  const handleConnect = async (userId) => {
    // Implementation for connection request
    console.log('Connecting to user:', userId)
  }

  const UserCard = ({ user }) => (
    <Card className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={user.avatar_url} />
            <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
              {((user.first_name?.[0] || '') + (user.last_name?.[0] || '')).toUpperCase() || user.email?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">
                {user.first_name} {user.last_name}
              </h3>
              <Badge variant={getRoleColor(user.role)} className="flex items-center gap-1">
                {getRoleIcon(user.role)}
                {user.role || 'user'}
              </Badge>
            </div>
            
            <div className="space-y-1 text-sm text-muted-foreground mb-4">
              <p className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                {user.email}
              </p>
              {user.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {user.phone}
                </p>
              )}
              {user.department && (
                <p>Department: {user.department}</p>
              )}
              {user.role === 'student' && user.roll_number && (
                <p>Roll Number: {user.roll_number}</p>
              )}
              {user.current_company && (
                <p>Company: {user.current_company}</p>
              )}
            </div>

            {user.bio && (
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {user.bio}
              </p>
            )}

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {user.instagram_link && (
                  <a href={user.instagram_link} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-4 h-4 text-pink-600 hover:text-pink-700" />
                  </a>
                )}
                {user.twitter_link && (
                  <a href={user.twitter_link} target="_blank" rel="noopener noreferrer">
                    <Twitter className="w-4 h-4 text-blue-500 hover:text-blue-600" />
                  </a>
                )}
                {user.facebook_link && (
                  <a href={user.facebook_link} target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-4 h-4 text-blue-600 hover:text-blue-700" />
                  </a>
                )}
              </div>
              <Button size="sm" onClick={() => handleConnect(user.id)}>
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
          <Users className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            User Management
          </h1>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users by name, email, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Tabs value={selectedRole} onValueChange={setSelectedRole} className="w-auto">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="admin">Admin</TabsTrigger>
                  <TabsTrigger value="faculty">Faculty</TabsTrigger>
                  <TabsTrigger value="student">Students</TabsTrigger>
                  <TabsTrigger value="alumni">Alumni</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        {/* User Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{filteredUsers.length}</div>
              <div className="text-sm text-muted-foreground">Total Users</div>
            </CardContent>
          </Card>
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {filteredUsers.filter(u => u.role === 'student').length}
              </div>
              <div className="text-sm text-muted-foreground">Students</div>
            </CardContent>
          </Card>
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {filteredUsers.filter(u => u.role === 'faculty').length}
              </div>
              <div className="text-sm text-muted-foreground">Faculty</div>
            </CardContent>
          </Card>
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">
                {filteredUsers.filter(u => u.role === 'alumni').length}
              </div>
              <div className="text-sm text-muted-foreground">Alumni</div>
            </CardContent>
          </Card>
        </div>

        {/* Users Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No users found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or filters.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default UserManagement