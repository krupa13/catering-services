"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

import { heroSlides } from "@/data/site-content"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length)
    }, 5500)

    return () => window.clearInterval(timer)
  }, [])

  const activeSlide = heroSlides[activeIndex]

  return (
    <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden">
      {heroSlides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt=""
          fill
          priority={index === 0}
          className={cn(
            "animate-soft-scale object-cover transition-opacity duration-700",
            index === activeIndex ? "opacity-100" : "opacity-0"
          )}
          sizes="100vw"
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(31,31,31,0.84),rgba(31,31,31,0.52),rgba(31,31,31,0.22))]" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-7xl items-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl text-white">
          <Badge className="animate-rise mb-5 bg-white/15 text-white ring-1 ring-white/25">
            {activeSlide.eyebrow}
          </Badge>
          <h1 className="animate-rise text-4xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            {activeSlide.title}
          </h1>
          <p className="animate-rise-delay mt-6 max-w-xl text-base leading-7 text-white/86 sm:text-lg sm:leading-8">
            {activeSlide.text}
          </p>
          <div className="animate-rise-delay mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <Button asChild className="h-11 bg-primary px-5">
              <Link href="/contact">Plan My Event</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 border-white/35 bg-white/10 px-5 text-white hover:bg-white/18 hover:text-white"
            >
              <Link href="/menu">Explore Menu</Link>
            </Button>
          </div>

          <div className="mt-10 flex gap-2" aria-label="Hero carousel controls">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  index === activeIndex ? "w-10 bg-white" : "w-2.5 bg-white/45"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
