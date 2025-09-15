import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer at Google",
    year: "Class of 2018",
    content: "AlumniConnect helped me find my current mentor who guided me through my career transition into tech. The networking opportunities are incredible!",
    avatar: "SJ",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Startup Founder",
    year: "Class of 2015",
    content: "The platform connected me with investors and co-founders from my alumni network. It's been instrumental in building my company.",
    avatar: "MC",
    rating: 5,
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Research Scientist",
    year: "Class of 2012",
    content: "Through AlumniConnect, I've collaborated on research projects with fellow alumni across different institutions. The academic network is outstanding.",
    avatar: "ER",
    rating: 5,
  },
];

const TestimonialSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from our community members about how AlumniConnect has transformed their professional journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="card-gradient shadow-medium hover-lift border-0">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-primary font-medium">{testimonial.year}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;