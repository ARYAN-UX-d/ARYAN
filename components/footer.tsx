import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"

export function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact Us" },
  ]

  const associateLinks = [
    { href: "/associate-academy", label: "Our Associate Academy" },
    { href: "/associate-school", label: "Our Associate School" },
  ]

  const policyLinks = [
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/refund", label: "Refund & Return Policy" },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/t10-cricket-logo.jpg"
                  alt="T10 Tennis Ball Cricket Association Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm">T10 Tennis Ball Cricket</h3>
                <p className="text-xs text-muted">Association of India</p>
              </div>
            </div>
            <p className="text-sm text-muted mb-4">
              Promoting and organizing tennis ball cricket tournaments across India, nurturing grassroot level talent.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1SU8A8zn5u/"
                className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/abhsingh1134?utm_source=qr&igsh=Yng1YWM2YTlyNW0w"
                className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {associateLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Policies</h3>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  Kashi Vidyapith Block, Near Panchayat Bhawan, Shivdaspur, Manduadih, Varanasi, Uttar Pradesh - 221103
                </span>
              </li>
              <li>
                <a
                  href="tel:+91 9415701006, 7905251534"
                  className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  ++91 9415701006, 7905251534
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@t10tbca.in"
                  className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  t10tennisballcricket2023@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-muted/20">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-muted">
            © {new Date().getFullYear()} T10 Tennis Ball Cricket Association of India. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
