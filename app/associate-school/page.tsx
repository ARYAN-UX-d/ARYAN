import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { School, MapPin, Phone, Mail } from "lucide-react"

const schools = [
  {
    name: "Delhi Public School - Cricket Wing",
    location: "New Delhi",
    address: "Mathura Road, New Delhi",
    phone: "+91 11 2634 5678",
    email: "cricket@dps.edu.in",
  },
  {
    name: "St. Xavier's Sports Academy",
    location: "Mumbai",
    address: "Fort, Mumbai",
    phone: "+91 22 2345 6789",
    email: "sports@stxaviers.edu.in",
  },
  {
    name: "Bishop Cotton School - Cricket",
    location: "Bangalore",
    address: "St. Mark's Road, Bangalore",
    phone: "+91 80 2228 9876",
    email: "cricket@bishopcotton.edu.in",
  },
  {
    name: "La Martiniere College - Sports",
    location: "Lucknow",
    address: "Hazratganj, Lucknow",
    phone: "+91 522 2345 678",
    email: "sports@lamartiniere.edu.in",
  },
]

export default function AssociateSchoolPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative py-20 bg-gradient-to-br from-primary to-accent">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Associate Schools</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Partner schools promoting cricket education alongside academics
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {schools.map((school) => (
                <Card key={school.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <School className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-card-foreground mb-2">{school.name}</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {school.address}
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {school.phone}
                          </p>
                          <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {school.email}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
