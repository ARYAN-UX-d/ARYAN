"use client"

import { useState, useEffect } from "react"
import { tournamentPhotos } from "@/lib/data"

export function PhotoCarousel() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setOffset((prev) => (prev + 1) % tournamentPhotos.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-16 bg-muted overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2">Tournament Moments</h2>
        <p className="text-center text-muted-foreground">Capturing the spirit of tennis ball cricket across India</p>
      </div>

      <div className="relative">
        <div
          className="flex gap-4 transition-transform duration-1000 ease-linear"
          style={{ transform: `translateX(-${offset * 320}px)` }}
        >
          {[...tournamentPhotos, ...tournamentPhotos, ...tournamentPhotos].map((photo, index) => (
            <div key={index} className="flex-shrink-0 w-[300px] h-[200px] rounded-xl overflow-hidden shadow-lg">
              <img
                src={photo || "/placeholder.svg"}
                alt={`Tournament moment ${(index % tournamentPhotos.length) + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
