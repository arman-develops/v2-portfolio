"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="pb-3 relative w-full h-screen md:min-h-[150] overflow-hidden">
      <Image src="/images/image.png" alt="Amon Victor - Software Engineer" fill className="object-cover object-right" priority />

      <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/70 to-transparent"></div>

      <div className="relative h-full flex items-center">
        <div className="section-max-width w-full">
          <div className="max-w-2xl">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-white text-balance">
                  Amon Victor
                </h1>
                <p className="text-lg text-white/80 text-balance">
                  Full-stack engineer specializing in web development, backend infrastructure, and cybersecurity.
                  Passionate about building systems that are both performant and secure.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Button
                  className="bg-primary hover:bg-primary/90 text-lg px-8"
                  onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Get in touch
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 text-lg px-8 bg-transparent"
                  onClick={() => {
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  View my work
                </Button>
              </div>

              <div className="pt-12 border-t border-white/20">
                <p className="text-white/50 text-sm mb-4">Trusted by</p>
                <div className="flex flex-wrap gap-8 md:gap-12">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-white">5+</p>
                    <p className="text-white/60 text-sm">Years Experience</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-white">40+</p>
                    <p className="text-white/60 text-sm">Projects Completed</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-white">100%</p>
                    <p className="text-white/60 text-sm">Client Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
