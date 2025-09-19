import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/integrations/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Users, Briefcase, GraduationCap, Wrench, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'

interface Event {
  id: string
  title: string
  description: string
  event_type: string
  event_date: string
  location?: string
  created_by: string
  organizer_name?: string
  max_participants?: number
  created_at: string
}

interface Job {
  id: string
  title: string
  company_name: string
  job_type: string
  location: string
  salary_range?: string
  description: string
  requirements?: string
  posted_by: string
  poster_name?: string
  created_at: string
  application_deadline: string
}

const StudentEvents = () => {
  const { user } = useAuth()
  const [events, setEvents] = useState<Event[]>([])
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'events' | 'jobs'>('events')

  useEffect(() => {
    fetchEventsAndJobs()
  }, [])

  const fetchEventsAndJobs = async () => {
    try {
      // Fetch events
      const { data: eventsData, error: eventsError } = await supabase
        .from('events')
        .select(`
          *,
          profiles!events_created_by_fkey(first_name, last_name)
        `)
        .gte('event_date', new Date().toISOString())
        .order('event_date', { ascending: true })

      if (eventsError) throw eventsError

      // Fetch jobs
      const { data: jobsData, error: jobsError } = await supabase
        .from('jobs')
        .select(`
          *,
          profiles!jobs_posted_by_fkey(first_name, last_name)
        `)
        .gte('application_deadline', new Date().toISOString())
        .order('created_at', { ascending: false })

      if (jobsError) throw jobsError

      setEvents(eventsData?.map(event => ({
        ...event,
        organizer_name: `${event.profiles?.first_name || ''} ${event.profiles?.last_name || ''}`
      })) || [])

      setJobs(jobsData?.map(job => ({
        ...job,
        poster_name: `${job.profiles?.first_name || ''} ${job.profiles?.last_name || ''}`
      })) || [])

    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'workshop':
        return <Wrench className="w-5 h-5" />
      case 'seminar':
        return <GraduationCap className="w-5 h-5" />
      case 'networking':
        return <Users className="w-5 h-5" />
      default:
        return <Calendar className="w-5 h-5" />
    }
  }

  const getJobIcon = (jobType: string) => {
    switch (jobType) {
      case 'internship':
        return <GraduationCap className="w-5 h-5" />
      case 'full-time':
        return <Briefcase className="w-5 h-5" />
      case 'part-time':
        return <Clock className="w-5 h-5" />
      default:
        return <Briefcase className="w-5 h-5" />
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
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Events & Opportunities
              </h1>
              <p className="text-muted-foreground">Latest updates, events, and career opportunities</p>
            </div>
            <Link to="/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-card/50 backdrop-blur-sm rounded-lg p-1 mb-8 w-fit">
          <Button
            variant={activeTab === 'events' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('events')}
            className="rounded-md"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Events
          </Button>
          <Button
            variant={activeTab === 'jobs' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('jobs')}
            className="rounded-md"
          >
            <Briefcase className="w-4 h-4 mr-2" />
            Jobs & Opportunities
          </Button>
        </div>

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
            {events.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No upcoming events</h3>
                <p className="text-muted-foreground">Check back later for new events</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <Card key={event.id} className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          {getEventIcon(event.event_type)}
                          <Badge variant="secondary">{event.event_type}</Badge>
                        </div>
                      </div>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {event.description}
                      </p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{format(new Date(event.event_date), 'PPP')}</span>
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>{event.location}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span>Organized by {event.organizer_name}</span>
                        </div>
                        {event.max_participants && (
                          <div className="flex items-center gap-2 text-sm">
                            <Users className="w-4 h-4 text-muted-foreground" />
                            <span>Max {event.max_participants} participants</span>
                          </div>
                        )}
                      </div>

                      <Button className="w-full" size="sm">
                        Register for Event
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-6">Job Opportunities</h2>
            {jobs.length === 0 ? (
              <div className="text-center py-12">
                <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No job postings available</h3>
                <p className="text-muted-foreground">Check back later for new opportunities</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                  <Card key={job.id} className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          {getJobIcon(job.job_type)}
                          <Badge variant="secondary">{job.job_type}</Badge>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {format(new Date(job.application_deadline), 'MMM dd')}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <p className="text-primary font-semibold">{job.company_name}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span>{job.location}</span>
                        </div>
                        {job.salary_range && (
                          <div className="flex items-center gap-2 text-sm">
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                            <span>{job.salary_range}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span>Posted by {job.poster_name}</span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {job.description}
                      </p>

                      {job.requirements && (
                        <div>
                          <h4 className="text-sm font-semibold mb-1">Requirements:</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {job.requirements}
                          </p>
                        </div>
                      )}

                      <Button className="w-full" size="sm">
                        View Details & Apply
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentEvents