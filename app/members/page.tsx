import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail } from "lucide-react"
import { leadershipTeam, stateSecretaries } from "@/lib/data"

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary to-accent">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Association Members</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Meet the dedicated leaders driving the T10 Tennis Ball Cricket Association of India
            </p>
          </div>
        </section>

        {/* Executive Committee */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-2">Executive Committee</h2>
            <p className="text-center text-muted-foreground mb-12">Our core leadership team</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* President */}
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={leadershipTeam.president.image || "/placeholder.svg"}
                    alt={leadershipTeam.president.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <div className="inline-block px-4 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full mb-3">
                    President
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{leadershipTeam.president.name}</h3>
                  <div className="flex justify-center gap-3 mt-4">
                    <a
                      href={`tel:${leadershipTeam.president.phone}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      {leadershipTeam.president.phone}
                    </a>
                  </div>
                  <a
                    href={`mailto:${leadershipTeam.president.email}`}
                    className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-2"
                  >
                    <Mail className="h-4 w-4" />
                    {leadershipTeam.president.email}
                  </a>
                </CardContent>
              </Card>

              {/* General Secretary */}
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group md:-mt-4">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={leadershipTeam.generalSecretary.image || "/placeholder.svg"}
                    alt={leadershipTeam.generalSecretary.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <div className="inline-block px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-3">
                    General Secretary
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">
                    {leadershipTeam.generalSecretary.name}
                  </h3>
                  <div className="flex justify-center gap-3 mt-4">
                    <a
                      href={`tel:${leadershipTeam.generalSecretary.phone}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      {leadershipTeam.generalSecretary.phone}
                    </a>
                  </div>
                  <a
                    href={`mailto:${leadershipTeam.generalSecretary.email}`}
                    className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-2"
                  >
                    <Mail className="h-4 w-4" />
                    {leadershipTeam.generalSecretary.email}
                  </a>
                </CardContent>
              </Card>

              {/* Treasurer */}
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={leadershipTeam.treasurer.image || "/placeholder.svg"}
                    alt={leadershipTeam.treasurer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <div className="inline-block px-4 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full mb-3">
                    Treasurer
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">{leadershipTeam.treasurer.name}</h3>
                  <div className="flex justify-center gap-3 mt-4">
                    <a
                      href={`tel:${leadershipTeam.treasurer.phone}`}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      {leadershipTeam.treasurer.phone}
                    </a>
                  </div>
                  <a
                    href={`mailto:${leadershipTeam.treasurer.email}`}
                    className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-2"
                  >
                    <Mail className="h-4 w-4" />
                    {leadershipTeam.treasurer.email}
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* State Secretaries */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-2">State Secretaries</h2>
            <p className="text-center text-muted-foreground mb-12">Representatives from across India</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {stateSecretaries.map((secretary, index) => (
                <Card
                  key={secretary.name}
                  className="overflow-hidden hover:shadow-lg transition-all duration-300 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={secretary.image || "/placeholder.svg"}
                      alt={secretary.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-4 text-center">
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-2">
                      {secretary.state}
                    </div>
                    <h3 className="font-semibold text-card-foreground">{secretary.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">State Secretary</p>
                    <a
                      href={`tel:${secretary.phone}`}
                      className="flex items-center justify-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors mt-2"
                    >
                      <Phone className="h-3 w-3" />
                      {secretary.phone}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Join Us CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Interested in Becoming a State Representative?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              We are expanding our network across India. If you're passionate about cricket and want to represent your
              state, get in touch with us.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
