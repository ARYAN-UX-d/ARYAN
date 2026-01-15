import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSlider } from "@/components/hero-slider"
import { PhotoCarousel } from "@/components/photo-carousel"
import { LeadershipCarousel } from "@/components/leadership-carousel"
import { StatsSection } from "@/components/stats-section"
import { EventPopup } from "@/components/event-popup"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Users, Target, Award } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Trophy,
    title: "National Tournaments",
    description: "Participate in prestigious tournaments across India",
  },
  {
    icon: Users,
    title: "Community Building",
    description: "Connect with cricket enthusiasts nationwide",
  },
  {
    icon: Target,
    title: "Skill Development",
    description: "Improve your game with expert guidance",
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Get recognized for your cricketing talent",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <EventPopup />

      <main>
        <HeroSlider />

        {/* Features Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2">Why Join Us?</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              T10 Tennis Ball Cricket Association of India provides a platform for players to showcase their talent and
              compete at the highest level
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card
                  key={feature.title}
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <feature.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <StatsSection />
        <LeadershipCarousel />
        <PhotoCarousel />

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-accent">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              Ready to Start Your Cricketing Journey?
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Register now for the upcoming T10 National Championship 2026 and compete with the best players from across
              India
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">Register Now</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
                asChild
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
