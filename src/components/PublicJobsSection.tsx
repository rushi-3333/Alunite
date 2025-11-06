import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, DollarSign, Calendar } from "lucide-react";
import { format } from "date-fns";

interface Job {
  id: string;
  title: string;
  company_name: string;
  description: string;
  location: string;
  job_type: string;
  salary_range: string;
  application_deadline: string;
}

export const PublicJobsSection = () => {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const { data } = await supabase
      .from('jobs')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(6);
    
    if (data) setJobs(data);
  };

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Latest Job Opportunities</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore career opportunities posted by our alumni network
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{job.job_type || 'Full-time'}</Badge>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardTitle className="line-clamp-2">{job.title}</CardTitle>
                <CardDescription className="font-semibold">{job.company_name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                
                {job.location && (
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-2 h-4 w-4" />
                    {job.location}
                  </div>
                )}
                {job.salary_range && (
                  <div className="flex items-center text-sm text-muted-foreground">
                    <DollarSign className="mr-2 h-4 w-4" />
                    {job.salary_range}
                  </div>
                )}
                {job.application_deadline && (
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    Apply by {format(new Date(job.application_deadline), 'PP')}
                  </div>
                )}
                <Button className="w-full mt-4">Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
