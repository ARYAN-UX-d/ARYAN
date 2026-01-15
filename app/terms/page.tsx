import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms & Conditions</h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using the T10 Tennis Ball Cricket Association of India website and services, you accept
                and agree to be bound by these Terms and Conditions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Registration</h2>
              <p className="text-muted-foreground">
                Players must provide accurate information during registration. False information may result in
                disqualification from tournaments.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Tournament Rules</h2>
              <p className="text-muted-foreground">
                All participants must adhere to the official tournament rules and regulations. The association reserves
                the right to disqualify any player or team for rule violations.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Code of Conduct</h2>
              <p className="text-muted-foreground">
                All participants are expected to maintain sportsmanship and respect towards fellow players, officials,
                and spectators.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Liability</h2>
              <p className="text-muted-foreground">
                The association is not liable for any injuries sustained during tournaments. Participants are advised to
                have appropriate insurance coverage.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
