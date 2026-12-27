import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/integrations/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Calendar, MapPin, Users, Video, Edit, Trash2, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  location: string
  meeting_link: string
  is_virtual: boolean
  max_participants: number
  event_type: string
  created_at: string
  is_active: boolean
}

const EventManagement = () => {
  const { user } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
    meeting_link: '',
    is_virtual: false,
    max_participants: '',
    event_type: ''
  })

  useEffect(() => {
    fetchEvents()
  }, [user])

  const fetchEvents = async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('created_by', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setEvents(data || [])
    } catch (error: unknown) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : "Could not update events. Please retry.",
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitEvent = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) return
    if (!eventForm.title || !eventForm.event_date) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      })
      return
    }

    try {
      const eventData = {
        title: eventForm.title,
        description: eventForm.description,
        event_date: eventForm.event_date,
        location: eventForm.location,
        meeting_link: eventForm.meeting_link,
        is_virtual: eventForm.is_virtual,
        max_participants: eventForm.max_participants ? parseInt(eventForm.max_participants) : null,
        event_type: eventForm.event_type,
        created_by: user.id
      }

      if (editingId) {
        const { error } = await supabase
          .from('events')
          .update(eventData)
          .eq('id', editingId)

        if (error) throw error
        
        toast({
          title: 'Success',
          description: 'Event updated successfully'
        })
      } else {
        const { error } = await supabase
          .from('events')
          .insert([eventData])

        if (error) throw error
        
        toast({
          title: 'Success',
          description: 'Event created successfully'
        })
      }

      setEventForm({
        title: '',
        description: '',
        event_date: '',
        location: '',
        meeting_link: '',
        is_virtual: false,
        max_participants: '',
        event_type: ''
      })
      setEditingId(null)
      fetchEvents()
    } catch (error: unknown) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : "Could not update events. Please retry.",
        variant: 'destructive'
      })
    }
  }

  const handleEditEvent = (event: Event) => {
    setEditingId(event.id)
    setEventForm({
      title: event.title,
      description: event.description || '',
      event_date: event.event_date?.split('T')[0] || '',
      location: event.location || '',
      meeting_link: event.meeting_link || '',
      is_virtual: event.is_virtual,
      max_participants: event.max_participants?.toString() || '',
      event_type: event.event_type || ''
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id)

      if (error) throw error

      toast({
        title: 'Success',
        description: 'Event deleted successfully'
      })
      fetchEvents()
    } catch (error: unknown) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : "Could not update events. Please retry.",
        variant: 'destructive'
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10 py-8">
      <div className="container mx-auto px-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/dashboard')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Event Form */}
          <Card className="sticky top-8 h-fit bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                {editingId ? 'Edit Event' : 'Create New Event'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitEvent} className="space-y-4">
                <div>
                  <Label htmlFor="title">Event Title *</Label>
                  <Input
                    id="title"
                    value={eventForm.title}
                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    placeholder="Alumni Networking Meetup"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="event_type">Event Type</Label>
                  <Input
                    id="event_type"
                    value={eventForm.event_type}
                    onChange={(e) => setEventForm({ ...eventForm, event_type: e.target.value })}
                    placeholder="Networking, Workshop, Reunion, etc."
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    placeholder="Describe the event..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="event_date">Event Date & Time *</Label>
                  <Input
                    id="event_date"
                    type="datetime-local"
                    value={eventForm.event_date}
                    onChange={(e) => setEventForm({ ...eventForm, event_date: e.target.value })}
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="is_virtual"
                    checked={eventForm.is_virtual}
                    onCheckedChange={(checked) => setEventForm({ ...eventForm, is_virtual: checked })}
                  />
                  <Label htmlFor="is_virtual">Virtual Event</Label>
                </div>

                {eventForm.is_virtual ? (
                  <div>
                    <Label htmlFor="meeting_link">Meeting Link</Label>
                    <Input
                      id="meeting_link"
                      value={eventForm.meeting_link}
                      onChange={(e) => setEventForm({ ...eventForm, meeting_link: e.target.value })}
                      placeholder="https://zoom.us/j/..."
                    />
                  </div>
                ) : (
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={eventForm.location}
                      onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                      placeholder="Conference Hall, Building A"
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="max_participants">Max Participants</Label>
                  <Input
                    id="max_participants"
                    type="number"
                    value={eventForm.max_participants}
                    onChange={(e) => setEventForm({ ...eventForm, max_participants: e.target.value })}
                    placeholder="Leave empty for unlimited"
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingId ? 'Update Event' : 'Create Event'}
                  </Button>
                  {editingId && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setEditingId(null)
                        setEventForm({
                          title: '',
                          description: '',
                          event_date: '',
                          location: '',
                          meeting_link: '',
                          is_virtual: false,
                          max_participants: '',
                          event_type: ''
                        })
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Events List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Your Events ({events.length})</h2>
            
            {events.length === 0 ? (
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="py-12 text-center">
                  <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No events created yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Create your first event to engage with the community
                  </p>
                </CardContent>
              </Card>
            ) : (
              events.map((event) => (
                <Card key={event.id} className="bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                        {event.event_type && (
                          <Badge variant="secondary" className="mt-2">
                            {event.event_type}
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditEvent(event)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteEvent(event.id)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {event.description && (
                      <p className="text-muted-foreground">{event.description}</p>
                    )}
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {new Date(event.event_date).toLocaleString()}
                    </div>

                    {event.is_virtual ? (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Video className="w-4 h-4" />
                        Virtual Event
                        {event.meeting_link && (
                          <a
                            href={event.meeting_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline ml-2"
                          >
                            Join Link
                          </a>
                        )}
                      </div>
                    ) : (
                      event.location && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {event.location}
                        </div>
                      )
                    )}

                    {event.max_participants && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        Max {event.max_participants} participants
                      </div>
                    )}

                    <div className="text-xs text-muted-foreground pt-2 border-t">
                      Posted on {new Date(event.created_at).toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventManagement
