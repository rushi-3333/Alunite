import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/integrations/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/hooks/use-toast'
import { ArrowLeft, Briefcase, Building2, MapPin, DollarSign, Calendar, Edit, Trash2 } from 'lucide-react'

interface Job {
  id: string
  title: string
  company_name: string
  job_type: string
  location: string
  salary_range: string
  description: string
  requirements: string
  application_deadline: string
  created_at: string
  is_active: boolean
}

const PostJob = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [jobForm, setJobForm] = useState({
    title: '',
    company_name: '',
    job_type: 'full-time',
    location: '',
    salary_range: '',
    description: '',
    requirements: '',
    application_deadline: ''
  })

  useEffect(() => {
    if (user) {
      fetchJobs()
    }
  }, [user])

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('posted_by', user?.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setJobs(data || [])
    } catch (error) {
      console.error('Error fetching jobs:', error)
      toast({
        title: 'Error',
        description: 'Failed to load jobs',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!jobForm.title || !jobForm.company_name || !jobForm.description) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      })
      return
    }

    try {
      if (editingId) {
        const { error } = await supabase
          .from('jobs')
          .update({
            ...jobForm,
            updated_at: new Date().toISOString()
          })
          .eq('id', editingId)

        if (error) throw error
        toast({
          title: 'Success',
          description: 'Job updated successfully'
        })
      } else {
        const { error } = await supabase
          .from('jobs')
          .insert([{
            ...jobForm,
            posted_by: user?.id,
            is_active: true
          }])

        if (error) throw error
        toast({
          title: 'Success',
          description: 'Job posted successfully'
        })
      }

      setJobForm({
        title: '',
        company_name: '',
        job_type: 'full-time',
        location: '',
        salary_range: '',
        description: '',
        requirements: '',
        application_deadline: ''
      })
      setEditingId(null)
      fetchJobs()
    } catch (error) {
      console.error('Error saving job:', error)
      toast({
        title: 'Error',
        description: 'Failed to save job',
        variant: 'destructive'
      })
    }
  }

  const handleEditJob = (job: Job) => {
    setJobForm({
      title: job.title,
      company_name: job.company_name,
      job_type: job.job_type,
      location: job.location,
      salary_range: job.salary_range,
      description: job.description,
      requirements: job.requirements,
      application_deadline: job.application_deadline
    })
    setEditingId(job.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDeleteJob = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return

    try {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', jobId)

      if (error) throw error
      toast({
        title: 'Success',
        description: 'Job deleted successfully'
      })
      fetchJobs()
    } catch (error) {
      console.error('Error deleting job:', error)
      toast({
        title: 'Error',
        description: 'Failed to delete job',
        variant: 'destructive'
      })
    }
  }

  const getJobTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'full-time': return 'bg-emerald-500'
      case 'part-time': return 'bg-blue-500'
      case 'contract': return 'bg-purple-500'
      case 'internship': return 'bg-orange-500'
      default: return 'bg-muted'
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple/5 to-teal/10">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple to-teal bg-clip-text text-transparent">
            Job Management
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Job Form */}
          <Card className="sticky top-8 h-fit shadow-ai border-purple/20">
            <CardHeader className="bg-gradient-to-r from-purple/10 to-teal/10">
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple" />
                {editingId ? 'Edit Job' : 'Post New Job'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmitJob} className="space-y-4">
                <div>
                  <Label htmlFor="title">Job Title *</Label>
                  <Input
                    id="title"
                    value={jobForm.title}
                    onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                    placeholder="e.g., Senior Software Engineer"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="company">Company Name *</Label>
                  <Input
                    id="company"
                    value={jobForm.company_name}
                    onChange={(e) => setJobForm({ ...jobForm, company_name: e.target.value })}
                    placeholder="e.g., Tech Corp"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="jobType">Job Type</Label>
                  <Select
                    value={jobForm.job_type}
                    onValueChange={(value) => setJobForm({ ...jobForm, job_type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={jobForm.location}
                    onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                    placeholder="e.g., Remote, New York, NY"
                  />
                </div>

                <div>
                  <Label htmlFor="salary">Salary Range</Label>
                  <Input
                    id="salary"
                    value={jobForm.salary_range}
                    onChange={(e) => setJobForm({ ...jobForm, salary_range: e.target.value })}
                    placeholder="e.g., $80k - $120k"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Job Description *</Label>
                  <Textarea
                    id="description"
                    value={jobForm.description}
                    onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                    placeholder="Describe the role, responsibilities, and requirements..."
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea
                    id="requirements"
                    value={jobForm.requirements}
                    onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                    placeholder="List the key requirements and qualifications..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="deadline">Application Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={jobForm.application_deadline}
                    onChange={(e) => setJobForm({ ...jobForm, application_deadline: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-purple to-teal hover:shadow-glow">
                  {editingId ? 'Update Job' : 'Post Job'}
                </Button>
                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setEditingId(null)
                      setJobForm({
                        title: '',
                        company_name: '',
                        job_type: 'full-time',
                        location: '',
                        salary_range: '',
                        description: '',
                        requirements: '',
                        application_deadline: ''
                      })
                    }}
                  >
                    Cancel Edit
                  </Button>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Posted Jobs */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Your Posted Jobs</h2>
            {jobs.length === 0 ? (
              <Card className="p-12 text-center border-dashed">
                <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No jobs posted yet</p>
              </Card>
            ) : (
              jobs.map((job) => (
                <Card key={job.id} className="group hover:shadow-ai transition-all duration-300 border-purple/10">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge className={getJobTypeColor(job.job_type)}>
                            {job.job_type}
                          </Badge>
                          {job.is_active ? (
                            <Badge variant="outline" className="border-emerald-500 text-emerald-500">
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-muted text-muted">
                              Inactive
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditJob(job)}
                          className="hover:bg-purple/10"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteJob(job.id)}
                          className="hover:bg-destructive/10 text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="w-4 h-4" />
                      <span>{job.company_name}</span>
                    </div>
                    {job.location && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                    )}
                    {job.salary_range && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.salary_range}</span>
                      </div>
                    )}
                    <p className="text-sm">{job.description}</p>
                    {job.requirements && (
                      <div>
                        <p className="font-semibold text-sm mb-1">Requirements:</p>
                        <p className="text-sm text-muted-foreground">{job.requirements}</p>
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="text-sm text-muted-foreground">
                        Posted: {new Date(job.created_at).toLocaleDateString()}
                      </div>
                      {job.application_deadline && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Deadline: {new Date(job.application_deadline).toLocaleDateString()}</span>
                        </div>
                      )}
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

export default PostJob
