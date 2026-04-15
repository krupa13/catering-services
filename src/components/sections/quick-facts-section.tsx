import { quickFacts } from "@/data/site-content"

export function QuickFactsSection() {
  return (
    <section className="border-b bg-card">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3 lg:px-8">
        {quickFacts.map(([label, value]) => (
          <div key={label} className="premium-card animate-rise rounded-lg border bg-background p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {label}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
