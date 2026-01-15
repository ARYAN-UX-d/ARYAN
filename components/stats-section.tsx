"use client"

import { useEffect, useState } from "react"
import { Users, MapPin, Trophy, Calendar } from "lucide-react"

const stats = [
  { icon: Users, label: "Registered Players", value: 5000, suffix: "+" },
  { icon: MapPin, label: "States Covered", value: 28, suffix: "" },
  { icon: Trophy, label: "Tournaments Held", value: 150, suffix: "+" },
  { icon: Calendar, label: "Years of Excellence", value: 10, suffix: "+" },
]

export function StatsSection() {
  const [counts, setCounts] = useState(stats.map(() => 0))
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("stats-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const timers = stats.map((stat, index) => {
      const increment = stat.value / 50
      let current = 0

      return setInterval(() => {
        current += increment
        if (current >= stat.value) {
          current = stat.value
          clearInterval(timers[index])
        }
        setCounts((prev) => {
          const newCounts = [...prev]
          newCounts[index] = Math.floor(current)
          return newCounts
        })
      }, 30)
    })

    return () => timers.forEach(clearInterval)
  }, [isVisible])

  return (
    <section id="stats-section" className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="h-10 w-10 mx-auto mb-4 text-accent" />
              <div className="text-3xl md:text-4xl font-bold mb-2">
                {counts[index]}
                {stat.suffix}
              </div>
              <div className="text-sm text-primary-foreground/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
