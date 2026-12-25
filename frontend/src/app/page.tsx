"use client";

import ImageSlider from "@/app/_components/ImageSlider";
import LandingBanner from "@/app/_components/LandingBanner";
import LandingContentSections from "@/app/_components/LandingContentSections";
import LandingHero from "@/app/_components/LandingHero";
import { useState, useEffect } from "react";

export default function Home() {
  const [sliderUpdate, setSliderUpdate] = useState(0);

  // Listen for slider updates from admin panel
  useEffect(() => {
    const handleStorageChange = () => {
      setSliderUpdate(prev => prev + 1);
    };

    // Listen for storage changes (when admin updates sliders)
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-sky-50/60">
      {/* Admin-managed slider; falls back to the default hero when no slides are published */}
      <ImageSlider
        key={sliderUpdate}
        className="w-full h-[50vh] sm:h-[65vh] md:h-[72vh] max-h-[600px] sm:max-h-[900px]"
        autoPlay={true}
        interval={5000}
        showControls={true}
        showIndicators={true}
        externalUpdate={sliderUpdate}
        fallback={<LandingBanner />}
      />

      {/* Hero Content Section */}
      <LandingHero />
      {/* Content Sections */}
      <LandingContentSections />
    </div>
  );
}
