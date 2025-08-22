// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-22T11:02:57.946Z
// Section: about
// Category: about
// Template ID: about-c001
// Page: Photography Masterclass
// Component: About

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Camera,
  Aperture,
  Shutter,
  Compass,
  Award,
  Users,
  TrendingUp,
  Globe,
  ArrowRight,
  Quote,
  Star
} from "lucide-react"

export default function About() {
  const values = [
    {
      icon: Camera,
      title: "Mastering the Fundamentals",
      description: "Dive deep into the core principles of photography, from aperture and shutter speed to composition and lighting."
    },
    {
      icon: Aperture,
      title: "Creative Experimentation",
      description: "Unlock your artistic vision and learn techniques to capture stunning, one-of-a-kind images."
    },
    {
      icon: Shutter,
      title: "Capturing Moments",
      description: "Develop the skills to freeze time and immortalize the world around you in breathtaking detail."
    },
    {
      icon: Compass,
      title: "Exploring Your Passion",
      description: "Embark on a journey of self-discovery, finding your unique photographic style and voice."
    }
  ]

  const stats = [
    { value: "10+", label: "Years of Experience", icon: Award },
    { value: "5K+", label: "Students Trained", icon: Users },
    { value: "99%", label: "Student Satisfaction", icon: TrendingUp },
    { value: "20+", label: "Countries Reached", icon: Globe }
  ]

  const team = [
    {
      name: "Jake Wilson",
      role: "Lead Instructor",
      image: "JW",
      bio: "Award-winning photographer with over a decade of experience teaching aspiring creatives."
    },
    {
      name: "Emily Nguyen",
      role: "Creative Director",
      image: "EN",
      bio: "Renowned for her innovative approach to visual storytelling and mentoring emerging talent."
    },
    {
      name: "David Lee",
      role: "Technical Advisor",
      image: "DL",
      bio: "Passionate about bridging the gap between technology and artistic expression."
    },
    {
      name: "Sophia Ramirez",
      role: "Community Manager",
      image: "SR",
      bio: "Dedicated to fostering a supportive, collaborative environment for photographers of all levels."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Photography Masterclass
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Elevate Your Photography Skills
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              with Expert Guidance
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover the secrets to capturing stunning, professional-quality images and
            transforming your passion for photography into a rewarding career.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Approach</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                At Photography Masterclass, we believe that anyone can become a skilled
                photographer with the right guidance and support. Our comprehensive
                curriculum is designed to take you from beginner to pro, unlocking your
                creative potential and equipping you with the technical expertise to
                capture breathtaking images.
              </p>
              <p>
                Guided by our award-winning instructors, you'll embark on a transformative
                journey, mastering the fundamentals of photography and exploring innovative
                techniques to elevate your work. Whether you're an aspiring hobbyist or
                looking to turn your passion into a profession, we're here to help you
                achieve your goals.
              </p>
            </div>
            <Button className="group">
              Learn More About Our Approach
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Photography Masterclass has been a game-changer for my creative
                      journey. The expert guidance and supportive community have
                      transformed the way I see the world through my lens."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Emily Nguyen, Creative Director</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
            <p className="text-muted-foreground">
              The principles that guide our approach to photography education and
              community building.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Talented Team</h3>
            <p className="text-muted-foreground">
              The passionate experts who will guide you on your photography journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group">
              View All Instructors
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Photography Masterclass has been a game-changer for my creative journey.
                The expert guidance and supportive community have transformed the way I
                see the world through my lens."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  EN
                </div>
                <div className="text-left">
                  <div className="font-semibold">Emily Nguyen</div>
                  <div className="text-sm text-muted-foreground">Creative Director</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}