// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-22T11:02:58.055Z
// Section: services
// Category: services
// Template ID: services-c001
// Page: Photography Masterclass
// Component: Services

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Camera, 
  Aperture, 
  Compass, 
  Layers, 
  Brush,
  ArrowRight
} from "lucide-react"

export default function PhotographyMasterclassServices() {
  const services = [
    {
      id: "photography-fundamentals",
      title: "Photography Fundamentals",
      description: "Master the core principles of photography, including exposure, composition, and lighting.",
      icon: Camera,
      badge: "Essential",
      features: ["Camera Settings", "Lighting Techniques", "Composition Rules"],
      link: "/services/photography-fundamentals"
    },
    {
      id: "advanced-techniques",
      title: "Advanced Techniques",
      description: "Explore advanced photography skills like long exposure, astrophotography, and creative editing.",
      icon: Aperture,
      features: ["Long Exposure", "Astrophotography", "Creative Editing"],
      link: "/services/advanced-techniques"
    },
    {
      id: "post-processing",
      title: "Post-Processing",
      description: "Learn professional photo editing workflows to enhance your images and develop your style.",
      icon: Brush,
      badge: "Popular",
      features: ["Lightroom Mastery", "Photoshop Techniques", "Color Grading"],
      link: "/services/post-processing"
    },
    {
      id: "field-skills",
      title: "Field Skills",
      description: "Develop practical skills for capturing stunning photos in various outdoor environments.",
      icon: Compass,
      features: ["Landscape Photography", "Portrait Shooting", "Travel Photography"],
      link: "/services/field-skills"
    },
    {
      id: "studio-lighting",
      title: "Studio Lighting",
      description: "Discover the art of studio lighting and how to create professional-looking portraits.",
      icon: Layers,
      features: ["Lighting Setups", "Posing Techniques", "Product Photography"],
      link: "/services/studio-lighting"
    },
    {
      id: "gear-and-equipment",
      title: "Gear and Equipment",
      description: "Learn how to choose the right camera, lenses, and accessories to elevate your photography.",
      icon: Aperture,
      features: ["Camera Selection", "Lens Recommendations", "Accessory Guide"],
      link: "/services/gear-and-equipment"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Photography Masterclass
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Courses to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Elevate Your Photography
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore a wide range of photography topics and master the skills to capture stunning images.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            
            return (
              <Card 
                key={service.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="size-1.5 rounded-full bg-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Learn More Link */}
                  <Button 
                    variant="ghost" 
                    className="w-full group/btn justify-between hover:bg-primary/10"
                    asChild
                  >
                    <a href={service.link}>
                      <span>Learn More</span>
                      <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to take your photography to the next level?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary">
              Enroll Now
            </Button>
            <Button size="lg" variant="outline">
              Explore Curriculum
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}