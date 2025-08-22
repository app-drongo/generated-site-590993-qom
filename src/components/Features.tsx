// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-22T11:02:57.852Z
// Section: features
// Category: features
// Template ID: features-c001
// Page: Photography Masterclass
// Component: Features

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Camera, 
  Aperture, 
  Shutter, 
  Compass, 
  Layers, 
  Brush,
  Cpu,
  Headphones,
  Lock
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Camera,
      title: "Master Camera Settings",
      description: "Understand aperture, shutter speed, ISO, and more to take stunning photos."
    },
    {
      icon: Aperture,
      title: "Depth of Field Control",
      description: "Learn how to use aperture to create beautiful blurred backgrounds."
    },
    {
      icon: Shutter,
      title: "Freeze or Blur Motion",
      description: "Capture sharp, crisp action shots or create artistic motion blur."
    },
    {
      icon: Compass,
      title: "Composition Techniques",
      description: "Apply proven composition rules to create visually compelling images."
    },
    {
      icon: Layers,
      title: "Editing Masterclass",
      description: "Enhance your photos with professional-level editing techniques."
    },
    {
      icon: Brush,
      title: "Creative Editing",
      description: "Explore advanced editing tools to add unique artistic flair to your work."
    },
    {
      icon: Cpu,
      title: "AI-Powered Assistance",
      description: "Leverage AI to streamline your workflow and take your photos to the next level."
    },
    {
      icon: Headphones,
      title: "Lifetime Support",
      description: "Get personalized guidance and support from the instructor whenever you need it."
    },
    {
      icon: Lock,
      title: "Lifetime Access",
      description: "Learn at your own pace with unlimited access to all course materials."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            What You'll Learn
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Curriculum to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Become a Photography Pro
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dive deep into the essential skills and techniques to master the art of photography,
            from camera settings to advanced editing and creative expression.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Photography
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <p className="text-base leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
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
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Enroll Now
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}