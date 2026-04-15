import { Check } from "lucide-react"

import { SectionIntro } from "@/components/section-intro"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { packages } from "@/data/site-content"

export function PackagesSection() {
  return (
    <section id="packages" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionIntro
          badge="Packages"
          title="Start simple, then customize."
          className="max-w-2xl"
        />
        <p className="max-w-md text-muted-foreground">
          Packages keep planning easy while still leaving room for menu changes,
          guest preferences, and venue needs.
        </p>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {packages.map((plan) => (
          <Card key={plan.name} className="premium-card animate-rise bg-card">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{plan.guests}</p>
              <p className="pt-3 text-xl font-semibold text-primary">{plan.price}</p>
            </CardHeader>
            <CardContent>
              <Separator className="mb-5" />
              <ul className="grid gap-3 text-sm text-muted-foreground">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                        <Check className="size-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
