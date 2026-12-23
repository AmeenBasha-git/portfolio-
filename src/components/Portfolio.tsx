"use client";

import React, { useEffect, useRef, useState } from "react";
import AnimatedBackground from "./portfolio/AnimatedBackground";
import Navigation from "./portfolio/Navigation";
import ScrollProgress from "./portfolio/ScrollProgress";
import HeroSection from "./portfolio/HeroSection";
import AboutSection from "./portfolio/AboutSection";
import ExperienceSection from "./portfolio/ExperienceSection";
import ProjectsSection from "./portfolio/ProjectsSection";
import TechStackSection from "./portfolio/TechStackSection";
import EducationSection from "./portfolio/EducationSection";
import ContactSection from "./portfolio/ContactSection";

export type PortfolioTheme = "light" | "dark" | "auto";

export default function Portfolio() {
  const [theme, setTheme] = useState<PortfolioTheme>("auto");
  const [sectionDark, setSectionDark] = useState(true);
  const dark = theme === "dark" || (theme === "auto" && sectionDark);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateTheme = () => {
      const projects = document.getElementById("projects");
      const contact = document.getElementById("contact");
      const boundary = window.innerHeight * 0.42;
      setSectionDark(!projects || projects.getBoundingClientRect().top > boundary ||
        Boolean(contact && contact.getBoundingClientRect().top < boundary));
    };
    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, []);

  useEffect(() => () => { void audio.current?.close(); }, []);

  async function playSound() {
    try {
      const context = audio.current ??= new AudioContext();
      if (context.state === "suspended") await context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(720, now);
      oscillator.frequency.exponentialRampToValueAtTime(410, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.14);
    } catch {
      // Sound is optional when audio playback is unavailable.
    }
  }

  return (
    <div className="portfolio-shell" data-theme={dark ? "dark" : "light"} data-motion={motionEnabled ? "on" : "off"}
      onClickCapture={event => {
        if (soundEnabled && (event.target as Element).closest("a,button") && !(event.target as Element).closest("[data-sound-toggle]")) void playSound();
      }}>
      <AnimatedBackground motionEnabled={motionEnabled} dark={dark} />
      <Navigation theme={theme} onThemeChange={setTheme} motionEnabled={motionEnabled}
        onMotionChange={() => setMotionEnabled(value => !value)}
        soundEnabled={soundEnabled} onSoundChange={() => {
          if (!soundEnabled) void playSound();
          setSoundEnabled(value => !value);
        }} />
      <ScrollProgress />
      <main className="portfolio-main">
        <HeroSection motionEnabled={motionEnabled} onMotionChange={() => setMotionEnabled(value => !value)} />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <TechStackSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}
