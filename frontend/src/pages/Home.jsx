import React from "react";

import HeroCarousel from "../components/home/HeroCarousel";

import AboutPreview from "../components/home/AboutPreview";

import FeatureCards from "../components/home/FeatureCards";

import AdmissionBanner from "../components/home/AdmissionBanner";

export default function Home() {
  return (
    <div className="-mt-[calc(4rem+28px)]">
      <HeroCarousel />

      <AboutPreview />

      <FeatureCards />

      <AdmissionBanner />
    </div>
  );
}