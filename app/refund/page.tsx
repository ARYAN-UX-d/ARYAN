import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Refund & Return Policy</h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Registration Fee Refund</h2>
              <p className="text-muted-foreground">
                Registration fees are not refundable .
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Cancellation by Association</h2>
              <p className="text-muted-foreground">
                If a tournament is cancelled by the association, full refunds will be processed within 7-10 business
                days.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Non-Refundable Cases</h2>
              <p className="text-muted-foreground">
                Refunds will not be provided for disqualification due to rule violations or no-show at the tournament.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Request Refund</h2>
              <p className="text-muted-foreground">
                To request a refund, please email t10tennisballcricket2023@gmail.com with your registration details and receipt number.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
