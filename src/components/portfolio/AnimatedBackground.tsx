"use client";

import { useEffect, useRef } from "react";

type Particle = { radius: number; angle: number; speed: number; length: number; brightness: number; height: number };

export default function AnimatedBackground({ motionEnabled, dark }: { motionEnabled: boolean; dark: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let scroll = window.scrollY;
    let previousScroll = scroll;
    let energy = 0;
    let seed = 7241;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const particles: Particle[] = Array.from({ length: window.innerWidth < 768 ? 1200 : 3600 }, () => ({
      radius: 0.08 + Math.pow(random(), 0.8) * 1.18,
      angle: random() * Math.PI * 2,
      speed: 0.09 + random() * 0.22,
      length: 0.009 + random() * 0.065,
      brightness: 0.12 + random() * 0.8,
      height: (random() - 0.5) * 0.13,
    }));
    const stars = Array.from({ length: 240 }, () => ({
      x: random(), y: random(), size: 0.35 + random() * 0.85, opacity: 0.12 + random() * 0.25,
    }));

    function draw(now: number) {
      if (!context) return;
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      if (motionEnabled) {
        elapsed += delta;
        scroll += (window.scrollY - scroll) * 0.075;
        energy += (Math.min(Math.abs(scroll - previousScroll) / 22, 1) - energy) * 0.1;
        previousScroll = scroll;
      }
      const progress = scroll / Math.max(height, 1);
      const centerX = width * (0.53 + Math.sin(progress * 0.85) * 0.1);
      const centerY = height * (0.55 - Math.sin(progress * 0.65) * 0.15);
      const scale = Math.max(width, height) * (0.82 + Math.sin(progress * 0.7) * 0.12);
      const tilt = -0.16 + Math.sin(progress * 0.6) * 0.21;
      const flatten = 0.29 + Math.sin(progress * 0.75) * 0.10;
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);
      context.clearRect(0, 0, width, height);
      context.fillStyle = dark ? "#ffffff" : "#191919";
      for (const star of stars) {
        context.globalAlpha = star.opacity * (dark ? 0.85 : 0.25);
        context.fillRect(star.x * width, star.y * height, star.size, star.size);
      }

      context.strokeStyle = dark ? "#ffffff" : "#191919";
      context.lineWidth = 0.55;
      // Thin broken orbital paths provide a continuous current behind the moving particles.
      for (let ring = 0; ring < 65; ring++) {
        const radius = scale * (0.10 + ring * 0.016);
        const start = elapsed * (0.035 + ring * 0.0008) + ring * 1.83 + progress * 0.6;
        context.globalAlpha = (dark ? 0.045 + energy * 0.035 : 0.012) * (1 + (ring % 5) / 5);
        context.beginPath();
        context.ellipse(centerX, centerY, radius, radius * flatten, tilt, start, start + Math.PI * (0.65 + (ring % 7) * 0.12));
        context.stroke();
      }
      context.lineWidth = 0.65;
      for (const particle of particles) {
        const angle = particle.angle + elapsed * particle.speed / Math.sqrt(particle.radius) + progress * 0.75;
        const tail = angle - particle.length * (1 + energy * 7);
        const radius = particle.radius * scale;
        const depth = 1 + Math.sin(angle) * 0.23;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * flatten + particle.height * scale;
        const tx = Math.cos(tail) * radius;
        const ty = Math.sin(tail) * radius * flatten + particle.height * scale;
        context.globalAlpha = particle.brightness * depth * (dark ? 0.36 + energy * 0.32 : 0.07 + energy * 0.035);
        context.beginPath();
        context.moveTo(centerX + tx * cosTilt - ty * sinTilt, centerY + tx * sinTilt + ty * cosTilt);
        context.lineTo(centerX + x * cosTilt - y * sinTilt, centerY + x * sinTilt + y * cosTilt);
        context.stroke();
      }
      context.globalAlpha = 1;
    }

    function resize() {
      if (!element || !context) return;
      width = element.clientWidth;
      height = element.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    function animate(now: number) {
      if (now - lastFrame >= 30) draw(now);
      frame = requestAnimationFrame(animate);
    }

    function syncVisibility() {
      cancelAnimationFrame(frame);
      lastFrame = 0;
      if (motionEnabled && !document.hidden) frame = requestAnimationFrame(animate);
    }

    resize();
    syncVisibility();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [motionEnabled, dark]);

  return (
    <div aria-hidden="true" className="portfolio-background">
      <canvas ref={canvas} className="orbital-field" />
      <div className="orbital-vignette" />
    </div>
  );
}
