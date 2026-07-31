"use client";

import React, { useEffect, useRef } from "react";
import AnimatedBackground from "./portfolio/AnimatedBackground";
import Navigation from "./portfolio/Navigation";
import HeroSection from "./portfolio/HeroSection";
import AboutSection from "./portfolio/AboutSection";
import ExperienceSection from "./portfolio/ExperienceSection";
import ProjectsSection from "./portfolio/ProjectsSection";
import TechStackSection from "./portfolio/TechStackSection";
import EducationSection from "./portfolio/EducationSection";
import ContactSection from "./portfolio/ContactSection";

export default function Portfolio() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-[var(--color-amber)] selection:text-white">
      <AnimatedBackground />
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-24 space-y-32">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <TechStackSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}
