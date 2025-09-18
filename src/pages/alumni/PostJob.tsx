import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { supabase } from '@/integrations/supabase/client'
import { Briefcase, Plus, Edit, Trash2, Building, MapPin, Calendar, DollarSign } from 'lucide-react'

const PostJob = () => {
  const { user } = useAuth()
  const { toast } = useToast()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingJob, setEditingJob] = useState(null)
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
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('posted_by', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setJobs(data || [])
    } catch (error) {
      console.error('Error fetching jobs:', error)
    }
    setLoading(false)
  }

  const handleSubmitJob = async () => {
    if (!jobForm.title || !jobForm.company_name) {
      toast({
        title: "Missing required fields",
        description: "Please fill in job title and company name.",
        variant: "destructive",
      })
      return
    }

    try {
      const jobData = {
        ...jobForm,
        posted_by: user.id,
        application_deadline: jobForm.application_deadline ? new Date(jobForm.application_deadline).toISOString() : null
      }

      if (editingJob) {
        const { error } = await supabase
          .from('jobs')
          .update(jobData)
          .eq('id', editingJob.id)
        
        if (error) throw error
        toast({ title: "Job updated successfully" })
      } else {
        const { error } = await supabase
          .from('jobs')
          .insert([jobData])
        
        if (error) throw error
        toast({ title: "Job posted successfully" })
      }

      setEditingJob(null)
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
      fetchJobs()
    } catch (error) {
      toast({
        title: "Error saving job",
        description: error.message,
        variant: "destructive",
      })
    }
  }

  const handleEditJob = (job) => {
    setEditingJob(job)
    setJobForm({
      title: job.title,
      company_name: job.company_name,
      job_type: job.job_type || 'full-time',
      location: job.location || '',
      salary_range: job.salary_range || '',
      description: job.description || '',
      requirements: job.requirements || '',
      application_deadline: job.application_deadline ? new Date(job.application_deadline).toISOString().slice(0, 10) : ''
    })
  }

  const handleDeleteJob = async (jobId) => {
    if (!confirm('Are you sure you want to delete this job posting?')) return

    try {
      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', jobId)

      if (error) throw error
      
      toast({ title: "Job deleted successfully" })
      fetchJobs()
    } catch (error) {
      toast({
        title: "Error deleting job",
        description: error.message,
        variant: "destructive",
      })
    }
  }

  const getJobTypeColor = (type) => {
    const colors = {
      'full-time': 'bg-green-500',
      'part-time': 'bg-blue-500',
      'contract': 'bg-orange-500',
      'internship': 'bg-purple-500'
    }
    return colors[type] || 'bg-gray-500'
  }

  if (loading) return <div className="flex items-center justify-center h-64">Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Job Postings
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Job Form */}
          <div className="lg:col-span-1">
            <Card className="bg-card/80 backdrop-blur-sm sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  {editingJob ? 'Edit Job' : 'Post New Job'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Job Title *</Label>
                  <Input
                    id="title"
                    value={jobForm.title}
                    onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                    placeholder="Software Engineer"
                  />
                </div>

                <div>
                  <Label htmlFor="company_name">Company Name *</Label>
                  <Input
                    id="company_name"
                    value={jobForm.company_name}
                    onChange={(e) => setJobForm({ ...jobForm, company_name: e.target.value })}
                    placeholder="Google, Microsoft, etc."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Job Type</Label>
                    <Select value={jobForm.job_type} onValueChange={(value) => setJobForm({ ...jobForm, job_type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full Time</SelectItem>
                        <SelectItem value="part-time">Part Time</SelectItem>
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
                      placeholder="San Francisco, Remote"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="salary_range">Salary Range</Label>
                  <Input
                    id="salary_range"
                    value={jobForm.salary_range}
                    onChange={(e) => setJobForm({ ...jobForm, salary_range: e.target.value })}
                    placeholder="$80,000 - $120,000"
                  />
                </div>

                <div>
                  <Label htmlFor="application_deadline">Application Deadline</Label>
                  <Input
                    id="application_deadline"
                    type="date"
                    value={jobForm.application_deadline}
                    onChange={(e) => setJobForm({ ...jobForm, application_deadline: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Job Description</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={jobForm.description}
                    onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                    placeholder="Describe the role, responsibilities, and what makes this opportunity great..."
                  />
                </div>

                <div>
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea
                    id="requirements"
                    rows={3}
                    value={jobForm.requirements}
                    onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                    placeholder="List the required skills, experience, and qualifications..."
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSubmitJob} className="flex-1">
                    {editingJob ? 'Update Job' : 'Post Job'}
                  </Button>
                  {editingJob && (
                    <Button variant="outline" onClick={() => {
                      setEditingJob(null)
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
                    }}>
                      Cancel
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Posted Jobs */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Your Posted Jobs</h2>
              <p className="text-muted-foreground">
                Manage your job postings and help current students and fellow alumni find opportunities.
              </p>
            </div>

            <div className="space-y-6">
              {jobs.map((job) => (
                <Card key={job.id} className="bg-card/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {job.company_name}
                          </div>
                          {job.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </div>
                          )}
                          {job.salary_range && (
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {job.salary_range}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getJobTypeColor(job.job_type)} text-white`}>
                          {job.job_type}
                        </Badge>
                        <Button size="sm" variant="outline" onClick={() => handleEditJob(job)}>
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDeleteJob(job.id)}>
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {job.description && (
                        <div>
                          <h4 className="font-medium mb-2">Description</h4>
                          <p className="text-sm text-muted-foreground">{job.description}</p>
                        </div>
                      )}

                      {job.requirements && (
                        <div>
                          <h4 className="font-medium mb-2">Requirements</h4>
                          <p className="text-sm text-muted-foreground">{job.requirements}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="text-sm text-muted-foreground">
                          Posted {new Date(job.created_at).toLocaleDateString()}
                        </div>
                        {job.application_deadline && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            Deadline: {new Date(job.application_deadline).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {jobs.length === 0 && (
                <Card className="bg-card/80 backdrop-blur-sm">
                  <CardContent className="p-12 text-center">
                    <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No jobs posted yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Help your alma mater by posting job opportunities for students and fellow alumni.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostJob