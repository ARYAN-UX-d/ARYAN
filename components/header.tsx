"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/members", label: "Association Members" },
    { href: "/gallery", label: "Gallery" },
    { href: "/register", label: "Player Registration" },
    { href: "/contact", label: "Contact Us" },
  ]

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:t10tennisballcricket2023@gmail.com"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">t10tennisballcricket2023@gmail.com</span>
              </a>
              <a
                href="tel:++91 9415701006, 7905251534"
                className="flex items-center gap-1 hover:text-accent transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">+91 9415701006, 7905251534</span>
              </a>
              <span className="hidden md:flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                Kashi Vidyapith Block, Shivdaspur, Manduadih, Varanasi, Uttar Pradesh - 221103
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/1SU8A8zn5u/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/abhsingh1134?utm_source=qr&igsh=Yng1YWM2YTlyNW0w"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <Link href="/login">
                <Button variant="secondary" size="sm" className="text-xs">
                  Admin Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-background border-b border-border shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 md:w-16 md:h-16">
                <Image
                  src="/t10-cricket-logo.jpg"
                  alt="T10 Tennis Ball Cricket Association Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-base md:text-xl lg:text-4xl text-foreground leading-tight">
                  T10 Tennis Ball Cricket
                </h1>
                <p className="text-xs md:text-xl lg:text-2xl text-muted-foreground">Association of India</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? "max-h-96 pb-4" : "max-h-0"
            }`}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
