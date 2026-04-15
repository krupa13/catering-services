import { PageShell } from "@/components/page-shell"
import { ContactSection } from "@/components/sections/contact-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { HeroCarousel } from "@/components/sections/hero-carousel"
import { MenuSection } from "@/components/sections/menu-section"
import { PackagesSection } from "@/components/sections/packages-section"
import { QuickFactsSection } from "@/components/sections/quick-facts-section"
import { ServicesSection } from "@/components/sections/services-section"
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section"

export default function Home() {
  return (
    <PageShell>
      <HeroCarousel />
      <QuickFactsSection />
      <ServicesSection />
      <MenuSection />
      <PackagesSection />
      <GallerySection />
      <WhyChooseUsSection />
      <ContactSection />
    </PageShell>
  )
}
