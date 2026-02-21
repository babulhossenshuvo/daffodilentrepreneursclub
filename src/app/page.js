"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ValuesSection } from "@/components/home/ValuesSection";
import { EventsSection } from "@/components/home/EventsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { JoinSection } from "@/components/home/JoinSection";
import { SectionNav } from "@/components/home/SectionNav";

export default function Home() {
  return (
    <div className="relative font-inter">
      {/* Fixed Navbar — always on top */}
      <Navbar />

      {/* Side navigation dots */}
      <SectionNav />

      {/* Scroll-snap container */}
      <div className="snap-container">
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <EventsSection />
        <GallerySection />
        <JoinSection />

        {/* Footer — inside scroll container as its own snap section */}
        <div className="snap-start">
          <Footer />
        </div>
      </div>
    </div>
  );
}
