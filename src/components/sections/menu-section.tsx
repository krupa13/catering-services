import Image from "next/image"
import { Check } from "lucide-react"

import { SectionIntro } from "@/components/section-intro"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { menuCategories } from "@/data/site-content"

export function MenuSection() {
  return (
    <section id="menu" className="rich-section bg-secondary/70">
      <div className="section-inner mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
        <SectionIntro
          badge="Menu Preview"
          title="Balanced spreads with familiar favorites."
          text="This starter menu keeps the first version simple. Later, we can turn it into a full menu page with filters, categories, and pricing."
          variant="default"
          className="lg:pt-3"
        />

        <Tabs defaultValue="vegetarian" className="block w-full min-w-0">
          <TabsList className="grid !h-auto !w-full grid-cols-2 gap-2 rounded-lg bg-background p-2 shadow-sm md:grid-cols-4">
            {menuCategories.map((category) => (
              <TabsTrigger
                key={category.key}
                value={category.key}
                className="h-11 rounded-lg px-3 text-sm data-active:bg-primary data-active:text-primary-foreground"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category.key} value={category.key} className="mt-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {category.items.map((item) => (
                  <article
                    key={item.name}
                    className="group/card premium-card animate-rise grid overflow-hidden rounded-lg border bg-card shadow-sm sm:grid-cols-[118px_1fr]"
                  >
                    <div className="relative min-h-40 overflow-hidden sm:min-h-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                        sizes="(min-width: 1024px) 118px, (min-width: 640px) 25vw, 100vw"
                      />
                    </div>
                    <div className="flex min-h-36 flex-col justify-between p-4">
                      <div>
                        <div className="mb-3 flex size-8 items-center justify-center rounded-lg bg-accent/10 text-accent transition-transform duration-300 group-hover/card:scale-110">
                          <Check className="size-4" />
                        </div>
                        <h3 className="text-base font-semibold">{item.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
