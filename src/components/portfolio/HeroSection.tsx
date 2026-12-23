"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function HeroSection({ motionEnabled, onMotionChange }: { motionEnabled: boolean; onMotionChange: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const reduced = !motionEnabled;
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const tiltX = useSpring(rotateX, { stiffness: 160, damping: 22 });
  const tiltY = useSpring(rotateY, { stiffness: 160, damping: 22 });
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="hero" ref={hero} className="hero-layout">
      <motion.div className="hero-copy" style={{ y: reduced ? 0 : textY }}>
        <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <span className="status-dot" /> Software engineer / Quant developer
        </motion.p>
        <h1 className="hero-title" aria-label="Ameen Basha">
          {["Ameen", "Basha"].map((word, index) => (
            <span className="hero-title-line" key={word}>
              <motion.span initial={reduced ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.12 + index * 0.14, ease }}>{word}<span className="hero-period">{index === 1 ? "." : ""}</span></motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.75 }}>
          <p className="hero-description">Engineering systems at the intersection of software, machine learning and quantitative finance.</p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <motion.a whileHover={reduced ? undefined : { y: -4 }} whileTap={{ scale: 0.97 }} className="hero-button primary" href="#projects">Explore my work <ArrowDown size={18} /></motion.a>
            <motion.a whileHover={reduced ? undefined : { y: -4 }} className="hero-button secondary" href="#contact">Get in touch <ArrowUpRight size={18} /></motion.a>
          </div>
        </motion.div>
      </motion.div>
      <motion.div className="portrait-shell" style={{ rotateX: reduced ? 0 : tiltX, rotateY: reduced ? 0 : tiltY, transformPerspective: 1000 }}
        onPointerMove={event => {
          if (reduced || event.pointerType === "touch") return;
          const rect = event.currentTarget.getBoundingClientRect();
          rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 12);
          rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
        }}
        onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}
        initial={reduced ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1.1, ease }}>
        <motion.div className="portrait-image" style={{ y: reduced ? 0 : portraitY }}>
          <Image src="/profile.jpg" alt="Ameen Basha" fill sizes="(max-width: 768px) 90vw, 38vw" className="object-cover object-center" preload />
        </motion.div>
        <div className="portrait-overlay" />
        <button type="button" className="portrait-motion-control" aria-label="Portrait animation" aria-pressed={motionEnabled} onClick={onMotionChange}>
          {motionEnabled ? "Pause motion" : "Play motion"}
        </button>
        <svg className="portrait-signal" viewBox="0 0 320 70" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M0 59 L27 54 L41 58 L62 42 L80 47 L103 34 L120 42 L141 19 L158 33 L180 23 L197 28 L213 15 L229 22 L246 11 L262 18 L284 5 L298 12 L320 2" />
        </svg>
        <div className="portrait-caption"><span>Software & quantitative development</span><ArrowUpRight size={20} /></div>
      </motion.div>
      <a className="hero-scroll" href="#projects"><ArrowDown size={16} /> Scroll to explore</a>
    </section>
  );
}
