"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react"

const galleryItems = [
  { type: "image", src: "/73.jpeg", caption: "Press Conference" },
  { type: "image", src: "/71.jpeg", caption: "Press Conference" },
  { type: "image", src: "/72.jpeg", caption: "Uttar Pradesh Team" },
  { type: "image", src: "/53.jpeg", caption: "Match Action - National Championship 2025" },
  { type: "video", src: "https://www.youtube.com/embed/tspPe1mCW4E", caption: "Tournament Highlights 2025" },
  { type: "image", src: "/54.jpeg", caption: "Trophy Celebration - Winner Team" },
  { type: "video", src: "https://www.youtube.com/embed/54A2nk1h290", caption: "Best Catches Compilation" },
  { type: "image", src: "/55.jpeg", caption: "Fans Cheering at the Stadium" },
  { type: "image", src: "/56.jpeg", caption: "Perfect Batting Shot" },
  { type: "video", src: "https://www.youtube.com/embed/ah6KxaokbBQ", caption: "Opening Ceremony Coverage" },
  { type: "image", src: "/57.jpeg", caption: "Fast Bowling Action" },
  { type: "image", src: "/58.jpeg", caption: "Award Ceremony" },
  { type: "video", src: "https://www.youtube.com/embed/kdZXj9XupwE", caption: "Final Match Moments" },
  { type: "image", src: "/59.jpeg", caption: "Team Photo Session" },
  { type: "image", src: "/60.jpeg", caption: "Practice Session" },
  { type: "image", src: "/61.jpeg", caption: "Tournament Venue" },
  { type: "video", src: "https://www.youtube.com/embed/eOPs3AWCaW0", caption: "Player Interviews" },
  { type: "image", src: "/62.jpeg", caption: "Tournament Venue" },
  { type: "video", src: "https://www.youtube.com/embed/MvJUzE46bf0", caption: "Player Interviews" },
  { type: "image", src: "/63.jpeg", caption: "Tournament Venue" },
  { type: "video", src: "https://www.youtube.com/embed/vJ_jVG6tnmY", caption: "Player Interviews" },
  { type: "image", src: "/64.jpeg", caption: "Tournament Venue" },
  { type: "video", src: "https://www.youtube.com/embed/00m3QBH1rRY", caption: "Player Interviews" },

]

const categories = ["All", "Photos", "Videos", "Matches", "Ceremonies"]

const getYouTubeVideoId = (url: string) => {
  const match = url.match(/(?:embed\/|v=)([a-zA-Z0-9_-]{11})/)
  return match ? match[1] : null
}

export default function GalleryPage() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === "All") return true
    if (activeCategory === "Photos") return item.type === "image"
    if (activeCategory === "Videos") return item.type === "video"
    return true
  })

  const openLightbox = (index: number) => {
    setSelectedItem(index)
  }

  const closeLightbox = () => {
    setSelectedItem(null)
  }

  const nextItem = () => {
    if (selectedItem !== null) {
      setSelectedItem((selectedItem + 1) % filteredItems.length)
    }
  }

  const prevItem = () => {
    if (selectedItem !== null) {
      setSelectedItem((selectedItem - 1 + filteredItems.length) % filteredItems.length)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary to-accent">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Capturing memorable moments from our tournaments across India
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item, index) => (
                <div
                  key={index}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                  onClick={() => openLightbox(index)}
                >
                  {item.type === "video" ? (
                    <div className="relative w-full h-full bg-black">
                      <img
                        src={`https://img.youtube.com/vi/${getYouTubeVideoId(item.src)}/maxresdefault.jpg`}
                        alt={item.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="h-8 w-8 text-white fill-white ml-1" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.src || "/placeholder.svg"}
                      alt={item.caption}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-end">
                    <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-sm font-medium">{item.caption}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {selectedItem !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={prevItem}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Previous item"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={nextItem}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Next item"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="max-w-6xl w-full max-h-[90vh] px-4">
              {filteredItems[selectedItem].type === "video" ? (
                <div className="w-full aspect-video rounded-lg overflow-hidden">
                  <iframe
                    src={`${filteredItems[selectedItem].src}?autoplay=1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <img
                  src={filteredItems[selectedItem].src || "/placeholder.svg"}
                  alt={filteredItems[selectedItem].caption}
                  className="max-w-full max-h-[70vh] object-contain mx-auto rounded-lg"
                />
              )}
              <p className="text-white text-center mt-4">{filteredItems[selectedItem].caption}</p>
              <p className="text-white/60 text-center text-sm mt-1">
                {selectedItem + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
