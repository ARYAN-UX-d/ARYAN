import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart, Shield } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To promote and develop tennis ball cricket at the grassroot level across India, providing opportunities for players to showcase their talent and compete at national level.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become the premier governing body for tennis ball cricket in India, recognized for excellence in organizing tournaments and nurturing cricketing talent.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Integrity, fair play, inclusivity, and passion for cricket drive everything we do. We believe in giving every player a fair chance to succeed.",
  },
  {
    icon: Shield,
    title: "Our Commitment",
    description:
      "We are committed to providing a safe, competitive, and enjoyable environment for all participants while maintaining the highest standards of sportsmanship.",
  },
]

const timeline = [
  { year: "2016", event: "Association founded in New Delhi" },
  { year: "2017", event: "First State-level tournament organized" },
  { year: "2018", event: "Expanded to 10 states across India" },
  { year: "2019", event: "First National Championship held" },
  { year: "2020", event: "Online training programs launched" },
  { year: "2021", event: "Reached 20 states coverage" },
  { year: "2022", event: "5000+ registered players milestone" },
  { year: "2023", event: "International collaborations initiated" },
  { year: "2024", event: "Youth development program launched" },
  { year: "2025", event: "All 28 states covered" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary to-accent">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Learn about our journey, mission, and commitment to promoting tennis ball cricket across India
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  T10 Tennis Ball Cricket Association of India
                </h2>
                <p className="text-muted-foreground mb-4">
                  The T10 Tennis Ball Cricket Association of India (T10TBCAI) is the premier governing body for tennis
                  ball cricket in India. Established in 2016, we have been at the forefront of promoting and organizing
                  tennis ball cricket tournaments across the country.
                </p>
                <p className="text-muted-foreground mb-4">
                  Our association brings together cricket enthusiasts from all walks of life, providing them with a
                  platform to showcase their talent and compete at various levels - from district to national
                  championships.
                </p>
                <p className="text-muted-foreground">
                  With presence in all 28 states of India and over 5000 registered players, we continue to grow and
                  nurture the spirit of cricket at the grassroot level.
                </p>
              </div>
              <div className="relative">
                <img
                  src="/cricket-team-celebration-trophy.jpg"
                  alt="Cricket team celebration"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                  <div className="text-4xl font-bold">10+</div>
                  <div className="text-sm">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">Our Journey</h2>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20" />
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center mb-8 ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                    <div className="bg-card p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                      <div className="text-primary font-bold text-lg">{item.year}</div>
                      <p className="text-muted-foreground text-sm">{item.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
