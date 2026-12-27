import React, { useState } from 'react'
import { Search, Filter, MapPin, Calendar, Building2, CheckCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

import {supabase} from '@/integrations/supabase/client'
type Person={id:string,name:string,initials:string,company:string,position:string,batch:string,location:string,skills:string[],avatar:string,companyColor:string,verified:boolean}
const AlumniSearch = () => {
  const [people,setPeople]=useState<Person[]>([])
  const [status,setStatus]=useState("Loading directory…")
  React.useEffect(()=>{
    let current=true
    supabase.from("profiles").select("*").eq("role","alumni").then(({data,error})=>{
      if(!current)return
      setStatus(error?"Directory unavailable. Please sign in and retry.":"")
      setPeople((data||[]).map(p=>({
        id:p.id,name:[p.first_name,p.last_name].join(" "),initials:(p.first_name?.[0]||"")+(p.last_name?.[0]||""),
        position:p.job_role||p.department||"",company:p.current_company||"",companyColor:"bg-primary",
        batch:String(p.graduation_year||"—"),location:p.location||"",verified:p.is_verified===true,
        skills:Array.isArray(p.skills)?p.skills:[],avatar:p.avatar_url||""
      })))
    })
    return ()=>{current=false}
  },[])
  const quickFilters=Array.from(new Set(people.flatMap(p=>[p.company,p.position]).filter(Boolean))).slice(0,10)
  const [searchQuery, setSearchQuery] = useState("")
  const [saved, setSaved] = useState<string[]>([])
  const handleSearch = setSearchQuery
  const handleQuickFilter = setSearchQuery
  const terms = searchQuery.toLowerCase().trim().split(/\s+/)
  const results = people.filter(person => {
    const text = [person.name, person.company, person.position, person.batch,
      person.location, ...person.skills].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Smart Alumni Discovery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore alumni profiles by employer, role, location, graduation year or skill. 
            Shortlist people for this session.
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Search alumni by company, role, skills... (e.g., 'Microsoft', 'Product Manager', 'React')"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-12 pr-32 py-6 text-lg rounded-full border-2 border-border/50 focus:border-primary"
            />
            <Button onClick={() => handleSearch("")}
              size="sm" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full px-6"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear
            </Button>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {quickFilters.map((filter) => (
              <Badge
                key={filter}
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
                onClick={() => handleQuickFilter(filter)}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{results.length}</div>
            <div className="text-muted-foreground">Results Found</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-500 mb-2">{people.length}</div>
            <div className="text-muted-foreground">Directory Profiles</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-500 mb-2">{people.filter(person => person.verified).length}</div>
            <div className="text-muted-foreground">Verified Profiles</div>
          </div>
        </div>

        {status && <p role="status" className="text-center">{status}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {results.map((alumni) => (
              <Card key={alumni.id} className="p-6 hover:shadow-lg transition-shadow border-border/50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={alumni.avatar} alt={alumni.name} />
                      <AvatarFallback className={`${alumni.companyColor} text-white font-semibold text-lg`}>
                        {alumni.initials}
                      </AvatarFallback>
                    </Avatar>
                    {alumni.verified && (
                      <CheckCircle className="absolute -top-1 -right-1 h-5 w-5 text-green-500 bg-background rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground truncate">{alumni.name}</h3>
                      {alumni.verified && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{alumni.position}</p>
                    <div className="flex items-center gap-1 text-sm">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className={`font-medium text-white px-2 py-1 rounded text-xs ${alumni.companyColor}`}>
                        {alumni.company}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Batch {alumni.batch}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{alumni.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {alumni.skills.slice(0, 3).map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {alumni.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{alumni.skills.length - 3}
                      </Badge>
                    )}
                  </div>

                  <Button className="w-full" size="sm" aria-pressed={saved.includes(alumni.id)}
                    onClick={() => setSaved(ids => ids.includes(alumni.id)
                      ? ids.filter(id => id !== alumni.id) : [...ids, alumni.id])}>
                    {saved.includes(alumni.id) ? "Remove from shortlist" : "Shortlist"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

        {/* No Results */}
        {results.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">No alumni found matching your search criteria.</div>
            <Button variant="outline" onClick={() => handleSearch("")}>
              Show All Alumni
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AlumniSearch