import { CalendarDays, ChefHat, Clock, Star } from "lucide-react"

import { SectionIntro } from "@/components/section-intro"
import { benefits } from "@/data/site-content"

const benefitIcons = {
  chef: ChefHat,
  calendar: CalendarDays,
  clock: Clock,
  star: Star,
}

export function WhyChooseUsSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
      <SectionIntro
        badge="Why Choose Us"
        title="Warm service, steady planning, reliable food."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {benefits.map((benefit) => {
          const Icon = benefitIcons[benefit.icon as keyof typeof benefitIcons]

          return (
            <div key={benefit.label} className="rounded-lg border bg-card p-5">
              <Icon className="mb-4 size-5 text-primary" />
              <p className="font-semibold">{benefit.label}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
