"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    image: "/placeholder.jpeg?height=700&width=1400",
    title: "T10 Tennis Ball Cricket Association of India",
    subtitle: "",
    description: "Promoting cricket at grassroot level across the nation",
  },
  {
    image: "/placeholder.jpeg?height=700&width=1400",
    title: "3RD SENIOR T10 TENNIS BALL CRICKET CHAMPIONSHIP DHANBAD 2026",
    subtitle: "",
    description: "Join India's largest tennis ball cricket tournament",
  },
  {
    image: "/placeholder.jpeg?height=700&width=1400",
    title: "",
    subtitle: "Building Champions",
    description: "Discover your cricketing potential with us",
  },
]

export function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrent(index)
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center text-white">
              <h2
                className={`text-lg md:text-xl text-accent font-semibold mb-2 transition-all duration-700 ${
                  index === current ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                {slide.subtitle}
              </h2>
              <h1
                className={`text-4xl md:text-5xl lg:text-7xl font-bold mb-4 text-balance transition-all duration-700 delay-100 ${
                  index === current ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                {slide.title}
              </h1>
              <p
                className={`text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                  index === current ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                {slide.description}
              </p>
              <div
                className={`flex flex-wrap justify-center gap-4 transition-all duration-700 delay-300 ${
                  index === current ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <Button size="lg" asChild>
                  <Link href="/register">Register Now</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-black"
                  asChild
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? "bg-primary w-8" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
