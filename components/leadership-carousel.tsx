"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react"
import { leadershipTeam, stateSecretaries } from "@/lib/data"

export function LeadershipCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const allLeaders = [
    leadershipTeam.president,
    leadershipTeam.generalSecretary,
    leadershipTeam.treasurer,
    ...stateSecretaries.map((s) => ({ ...s, role: `State Secretary - ${s.state}` })),
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % allLeaders.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [allLeaders.length])

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + allLeaders.length) % allLeaders.length)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % allLeaders.length)
  }

  const visibleLeaders = [
    allLeaders[(currentIndex - 1 + allLeaders.length) % allLeaders.length],
    allLeaders[currentIndex],
    allLeaders[(currentIndex + 1) % allLeaders.length],
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2">Our Leadership</h2>
        <p className="text-center text-muted-foreground mb-12">Dedicated professionals leading the association</p>

        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {visibleLeaders.map((leader, index) => (
              <div
                key={`${leader.name}-${index}`}
                className={`transition-all duration-500 ${
                  index === 1 ? "scale-100 opacity-100 z-10" : "scale-75 opacity-50 hidden md:block"
                }`}
              >
                <div className="bg-card rounded-2xl shadow-xl overflow-hidden w-[280px] md:w-[320px]">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-card-foreground mb-1">{leader.name}</h3>
                    <p className="text-primary font-medium text-sm mb-4">{leader.role}</p>
                    <div className="flex justify-center gap-3">
                      <a
                        href={`tel:${leader.phone}`}
                        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                      </a>
                      {"email" in leader && (
                        <a
                          href={`mailto:${leader.email}`}
                          className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
            aria-label="Previous leader"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
            aria-label="Next leader"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {allLeaders.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-6" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to leader ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
