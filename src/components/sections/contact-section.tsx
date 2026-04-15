import { Mail, MapPin, Phone } from "lucide-react"

import { InquiryForm } from "@/components/inquiry-form"
import { Badge } from "@/components/ui/badge"

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,164,65,0.24),transparent_34%),linear-gradient(135deg,rgba(47,111,94,0.32),transparent_45%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="animate-rise">
          <Badge className="bg-white/15 text-white ring-1 ring-white/20">
            Contact
          </Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to plan your event?
          </h2>
          <p className="mt-4 max-w-md text-primary-foreground/80">
            Send a few details and we will shape the first menu plan around your
            occasion, guest count, and service style.
          </p>
          <div className="mt-8 grid gap-4 text-sm text-primary-foreground/85">
            <p className="flex items-center gap-3">
              <Phone className="size-4" /> +91 98765 43210
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-4" /> hello@gatherandserve.com
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="size-4" /> Hyderabad, Telangana
            </p>
          </div>
        </div>
        <div className="premium-card animate-rise-delay rounded-lg bg-background p-5 text-foreground shadow-xl sm:p-7">
          <InquiryForm />
        </div>
      </div>
    </section>
  )
}
