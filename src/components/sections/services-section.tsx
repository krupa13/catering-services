import { ChefHat, MapPin, Sparkles, Users } from "lucide-react"

import { SectionIntro } from "@/components/section-intro"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { services } from "@/data/site-content"

const serviceIcons = {
  sparkles: Sparkles,
  users: Users,
  chef: ChefHat,
  map: MapPin,
}

export function ServicesSection() {
  return (
    <section id="services" className="rich-section bg-background">
      <div className="section-inner mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionIntro
          badge="Services"
          title="Catering that adapts to your occasion."
          text="Choose the event style, share your guest count, and we will shape the food plan around your space, timing, and preferences."
          className="max-w-2xl"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons]

            return (
              <Card key={service.title} className="premium-card animate-rise border-border bg-card">
                <CardHeader>
                  <span className="mb-4 flex size-11 items-center justify-center rounded-lg bg-secondary text-primary transition-transform duration-300 group-hover/card:rotate-3 group-hover/card:scale-110">
                    <Icon className="size-5" />
                  </span>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-muted-foreground">
                  {service.text}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
