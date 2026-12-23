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

export default function Portfolio() {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        } else {
          entry.target.classList.remove("active");
        }
      }
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".stack-slot > section"));
    let scheduled = 0;
    const measure = () => {
      for (const section of sections) {
        const top = Math.min(96, window.innerHeight - section.offsetHeight - 24);
        section.style.setProperty("--stack-top", `${top}px`);
      }
      updateDepth();
    };
    const updateDepth = () => {
      scheduled = 0;
      for (let index = 0; index < sections.length - 1; index++) {
        const nextTop = sections[index + 1].parentElement!.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1, (window.innerHeight - nextTop) / (window.innerHeight * 0.72)));
        sections[index].style.setProperty("--stack-depth", progress.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!scheduled) scheduled = requestAnimationFrame(updateDepth);
    };
    const observer = new ResizeObserver(measure);
    sections.forEach(section => observer.observe(section));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(scheduled);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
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
    <div className="portfolio-shell" data-theme="dark" data-motion={motionEnabled ? "on" : "off"}
      onClick={event => {
        const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[href^=\"#\"]");
        if (!anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const hash = anchor.getAttribute("href");
        const target = hash && document.getElementById(hash.slice(1));
        const slot = target && target.closest(".stack-slot");
        if (!slot || !hash) return;
        event.preventDefault();
        history.pushState(null, "", hash);
        slot.scrollIntoView({ behavior: motionEnabled ? "smooth" : "instant", block: "start" });
      }}
      onClickCapture={event => {
        if (soundEnabled && (event.target as Element).closest("a,button") && !(event.target as Element).closest("[data-sound-toggle]")) void playSound();
      }}>
      <AnimatedBackground motionEnabled={motionEnabled} />
      <Navigation motionEnabled={motionEnabled}
        onMotionChange={() => setMotionEnabled(value => !value)}
        soundEnabled={soundEnabled} onSoundChange={() => {
          if (!soundEnabled) void playSound();
          setSoundEnabled(value => !value);
        }} />
      <ScrollProgress />
      <main className="portfolio-main">
        <div className="stack-slot"><HeroSection motionEnabled={motionEnabled} onMotionChange={() => setMotionEnabled(value => !value)} /></div>
        <div className="stack-slot"><ProjectsSection /></div>
        <div className="stack-slot"><AboutSection /></div>
        <div className="stack-slot"><ExperienceSection /></div>
        <div className="stack-slot"><TechStackSection /></div>
        <div className="stack-slot"><EducationSection /></div>
        <div className="stack-slot"><ContactSection /></div>
      </main>
    </div>
  );
}
