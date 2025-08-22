// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-22T11:02:58.157Z
// Section: pricing
// Category: pricing
// Template ID: pricing-c001
// Page: Photography Masterclass
// Component: Pricing

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Camera } from "lucide-react"
import { cn } from "@/lib/utils"

export default function PhotographyMasterclassPricing() {
  const plans = [
    {
      name: "Beginner",
      description: "Get started with the essentials",
      price: "$97",
      period: "",
      badge: null,
      features: [
        "Photography Fundamentals",
        "Composition Techniques",
        "Lighting Basics",
        "Editing Workflows",
        "Community Support"
      ],
      cta: "Enroll Now",
      popular: false
    },
    {
      name: "Pro",
      description: "Unlock advanced photography skills",
      price: "$297",
      period: "",
      badge: "Best Value",
      features: [
        "Everything in Beginner",
        "Studio Lighting Mastery",
        "Landscape & Travel Photography",
        "Astrophotography & Long Exposure",
        "Creative Editing Masterclass",
        "Personalized Feedback",
        "Exclusive Community"
      ],
      cta: "Enroll Now",
      popular: true
    },
    {
      name: "Enterprise",
      description: "Custom solutions for teams and organizations",
      price: "Contact Us",
      period: "",
      badge: "Enterprise",
      features: [
        "Everything in Pro",
        "Dedicated Account Manager",
        "Custom Curriculum",
        "Private Training Sessions",
        "Enterprise-grade Security",
        "Unlimited Cloud Storage"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Photography Masterclass Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Invest in Your
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Photography Journey
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Choose the perfect plan to fit your photography goals and budget. 
            Unlock exclusive features and personalized support.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10 scale-105" 
                  : "border-border/50 hover:border-primary/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    {plan.badge}
                  </Badge>
                )}
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={cn(
                    "w-full text-base py-6",
                    plan.popular 
                      ? "bg-primary hover:bg-primary/90" 
                      : ""
                  )}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.popular && <Camera className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === "Pro" && (
                  <p className="text-center text-sm text-muted-foreground">
                    30-day money-back guarantee
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            Need a Custom Photography Solution?
          </h3>
          <p className="text-muted-foreground mb-6">
            Our team of photography experts can create a tailored curriculum 
            to meet the unique needs of your organization or team.
          </p>
          <Button variant="outline" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}