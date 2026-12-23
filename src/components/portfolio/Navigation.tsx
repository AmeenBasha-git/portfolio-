"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, Volume2, VolumeX, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const links = ["Projects", "About", "Experience", "Tech", "Education"];

interface NavigationProps {
  motionEnabled: boolean;
  onMotionChange: () => void;
  soundEnabled: boolean;
  onSoundChange: () => void;
}

export default function Navigation({ motionEnabled, onMotionChange, soundEnabled, onSoundChange }: NavigationProps) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Main navigation" className="portfolio-nav">
      <a href="#hero" className="nav-brand" onClick={() => setOpen(false)}>AB<span>.</span></a>
      <div className="nav-links">
        {links.map(item => <a key={item} className="nav-link" href={`#${item.toLowerCase()}`}>{item}</a>)}
      </div>
      <div className="nav-actions">
        <button className="nav-icon" title={motionEnabled ? "Pause motion" : "Play motion"} aria-label="Motion" aria-pressed={motionEnabled} onClick={onMotionChange}>
          {motionEnabled ? <Pause size={17} /> : <Play size={17} />}
        </button>
        <button className="nav-icon" data-sound-toggle title={soundEnabled ? "Mute sounds" : "Enable sounds"} aria-label="Sound" aria-pressed={soundEnabled} onClick={onSoundChange}>
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <a href="#contact" className="nav-contact">Contact <ArrowUpRight size={16} /></a>
        <button className="mobile-toggle nav-icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && <motion.div initial={{ opacity: 0, y: motionEnabled ? -12 : 0 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mobile-menu">
          {[...links, "Contact"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}<ArrowUpRight size={18} /></a>)}
        </motion.div>}
      </AnimatePresence>
    </nav>
  );
}
