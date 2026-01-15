import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, MapPin, Phone, Mail } from "lucide-react"

const academies = [
  {
    name: "T10 Cricket Academy Delhi",
    location: "New Delhi",
    address: "Sports Complex, Dwarka, New Delhi",
    phone: "+91 98765 11111",
    email: "delhi@t10academy.in",
  },
  {
    name: "T10 Cricket Academy Mumbai",
    location: "Mumbai",
    address: "Andheri Sports Club, Mumbai",
    phone: "+91 98765 22222",
    email: "mumbai@t10academy.in",
  },
  {
    name: "T10 Cricket Academy Bangalore",
    location: "Bangalore",
    address: "Koramangala Stadium, Bangalore",
    phone: "+91 98765 33333",
    email: "bangalore@t10academy.in",
  },
  {
    name: "T10 Cricket Academy Chennai",
    location: "Chennai",
    address: "Anna Nagar Ground, Chennai",
    phone: "+91 98765 44444",
    email: "chennai@t10academy.in",
  },
]

export default function AssociateAcademyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative py-20 bg-gradient-to-br from-primary to-accent">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Associate Academies</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Training centers across India nurturing the next generation of cricket talent
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {academies.map((academy) => (
                <Card key={academy.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-card-foreground mb-2">{academy.name}</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {academy.address}
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            {academy.phone}
                          </p>
                          <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {academy.email}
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
