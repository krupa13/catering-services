import Image from "next/image"

import { SectionIntro } from "@/components/section-intro"
import { galleryImages } from "@/data/site-content"

export function GallerySection() {
  return (
    <section id="gallery" className="rich-section bg-[#fffaf5]">
      <div className="section-inner mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionIntro
          badge="Gallery"
          title="Food that feels ready for the table."
          variant="default"
          className="max-w-2xl"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((item) => (
            <figure key={item.title} className="group/card premium-card animate-rise overflow-hidden rounded-lg border bg-card">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="p-4 text-sm font-medium">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
