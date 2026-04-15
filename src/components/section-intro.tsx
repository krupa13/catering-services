import { Badge } from "@/components/ui/badge"

type SectionIntroProps = {
  badge: string
  title: string
  text?: string
  variant?: "default" | "secondary"
  className?: string
}

export function SectionIntro({
  badge,
  title,
  text,
  variant = "secondary",
  className = "",
}: SectionIntroProps) {
  return (
    <div className={`animate-rise ${className}`}>
      <Badge variant={variant}>{badge}</Badge>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-muted-foreground">{text}</p> : null}
    </div>
  )
}
