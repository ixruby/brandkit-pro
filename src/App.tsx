import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const NavDot = () => (
  <svg width="4" height="4" viewBox="0 0 4 4" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <circle cx="2" cy="2" r="2" fill="white" />
  </svg>
);

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-1 py-1 rounded-md transition-all duration-300",
        scrolled ? "bg-black/50 backdrop-blur-xl border border-white/10" : "bg-transparent"
      )}
    >
      <a href="#" className="px-5 py-2.5 rounded text-sm font-bold tracking-tight bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
        BrandKit®
      </a>
      
      <div className="flex items-center gap-6 px-6 py-2.5 rounded bg-white/5 border border-white/10">
        {['Logo', 'Color', 'Type', 'Photo', 'Icons'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold tracking-tight hover:text-white/70 transition-colors">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-1 px-4 py-3.5 rounded bg-white/5 border border-white/10">
        <NavDot />
        <NavDot />
        <NavDot />
      </div>
    </motion.nav>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-[94vh] w-full max-w-[1200px] mx-auto mt-4 rounded-xl overflow-hidden flex flex-col items-center justify-between py-12 px-6">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-80"
        style={{
          background: 'conic-gradient(from 0deg at 62.9% 68.4%, rgba(0, 25, 255, 0) 14.4deg, rgb(207, 176, 176) 90deg, rgb(0, 25, 255) 206.9187513039274deg, rgb(0, 0, 0) 277.2deg)',
        }}
      />
      <div className="absolute inset-0 z-0 bg-black/20 mix-blend-overlay" />

      {/* Top Text */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="z-10 mt-16"
      >
        <p className="font-mono text-[10px] tracking-[-0.03em] uppercase opacity-80">
          &#123; BRANDKIT PRO &#125;
        </p>
      </motion.div>

      {/* Main Title */}
      <div className="z-10 flex flex-col items-center gap-8 w-full max-w-4xl text-center">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-[12vw] md:text-[240px] font-black leading-[0.8] tracking-[-0.07em]"
        >
          BrandKit
        </motion.h1>
        <motion.p 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-lg md:text-2xl font-black tracking-[-0.03em] uppercase"
        >
          BRAND DESIGN SYSTEM
        </motion.p>
      </div>

      {/* Bottom Text & Button */}
      <div className="z-10 flex flex-col items-center gap-12 w-full">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between w-full max-w-4xl px-8"
        >
          <p className="font-mono text-[10px] tracking-[-0.03em] uppercase opacity-80">A FULL SCALE</p>
          <p className="font-mono text-[10px] tracking-[-0.03em] uppercase opacity-80">BRAND IDENTITY SYSTEM</p>
        </motion.div>

        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          href="#explore"
          className="group flex items-center gap-4 bg-white/10 border border-white/10 rounded px-4 py-2 hover:bg-white/20 transition-all"
        >
          <span className="font-bold text-sm tracking-tight">Explore BrandKit®</span>
          <span className="bg-white text-black rounded p-1 group-hover:bg-gray-200 transition-colors">
            <ArrowRight size={14} strokeWidth={3} />
          </span>
        </motion.a>
      </div>
    </section>
  );
};

const IntroSection = () => {
  return (
    <section id="explore" className="w-full max-w-[1200px] mx-auto mt-4 bg-[#0a0a0a] rounded-xl px-6 py-24 md:py-32">
      <div className="max-w-[960px] mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
        
        {/* Left Column */}
        <div className="flex flex-col gap-2 md:w-1/4">
          <p className="text-[#6e6d82] text-sm font-bold tracking-[-0.02em]">BrandKit®</p>
          <p className="text-[#6e6d82] text-sm font-bold tracking-[-0.02em]">A full scale brand design system</p>
          <p className="text-[#6e6d82] text-sm font-bold tracking-[-0.02em] mt-8">(Overview)</p>
        </div>

        {/* Right Column */}
        <div className="md:w-3/4">
          <h2 className="text-4xl md:text-6xl font-black leading-none tracking-[-0.04em] text-balance">
            Welcome to the only brand system you'll ever need. BrandKit® is the most powerful brand design system available for Framer. This System gives you a beautiful platform to easily manage all of your brand. BrandKit® is the most powerful brand design system available for Framer. This System gives you a beautiful platform to easily manage all of your brand.
          </h2>
        </div>

      </div>
    </section>
  );
};

const IndexItem = ({ number, title, href }: { number: string, title: string, href: string }) => (
  <a 
    href={href}
    className="group flex items-center py-4 border-b border-white/10 hover:bg-white/[0.02] transition-colors"
  >
    <span className="font-mono text-sm tracking-[-0.04em] w-16 text-[#f5f1e6]/80 group-hover:text-white transition-colors">{number}</span>
    <span className="font-mono text-sm tracking-[-0.04em] uppercase flex-1 text-[#f5f1e6]/80 group-hover:text-white transition-colors">{title}</span>
    <span className="font-mono text-sm tracking-[-0.04em] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">view →</span>
  </a>
);

const IndexSection = () => {
  return (
    <section className="w-full max-w-[1200px] mx-auto mt-4 rounded-xl px-6 py-24 md:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-90"
        style={{
          background: 'conic-gradient(from 180deg at 50% 50%, rgb(20, 10, 204) 0deg, rgb(20, 10, 204) 118.8deg, rgb(20, 10, 204) 241.2deg, rgb(20, 10, 204) 360deg)',
          backgroundColor: 'rgb(20, 10, 204)'
        }}
      />
      
      <div className="relative z-10 max-w-[1000px] mx-auto flex flex-col gap-24">
        
        {/* Header */}
        <div className="flex justify-between items-end">
          <h3 className="text-6xl md:text-[120px] font-black leading-[0.8] tracking-[-0.05em]">Index</h3>
          <h3 className="text-6xl md:text-[120px] font-black leading-[0.8] tracking-[-0.05em]">(18)</h3>
        </div>

        {/* List */}
        <div className="flex flex-col gap-12">
          
          {/* Logo Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-white/20 pt-6">
            <h4 className="text-2xl md:text-[40px] font-black tracking-[-0.05em] leading-none md:w-1/3">Logo</h4>
            <div className="flex flex-col md:w-2/3">
              <IndexItem number="(1.1)" title="Logo Mark" href="#logo-mark" />
              <IndexItem number="(1.2)" title="Construction" href="#construction" />
              <IndexItem number="(1.3)" title="Placement" href="#placement" />
              <IndexItem number="(1.4)" title="Color" href="#logo-color" />
            </div>
          </div>

          {/* Color Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-white/20 pt-6">
            <h4 className="text-2xl md:text-[40px] font-black tracking-[-0.05em] leading-none md:w-1/3">Color</h4>
            <div className="flex flex-col md:w-2/3">
              <IndexItem number="(2.1)" title="PRIMARY" href="#primary" />
              <IndexItem number="(2.2)" title="SECONDARY" href="#secondary" />
              <IndexItem number="(2.3)" title="SHADES" href="#shades" />
              <IndexItem number="(2.4)" title="SPECTRUM" href="#spectrum" />
              <IndexItem number="(2.5)" title="combination" href="#combination" />
            </div>
          </div>

          {/* Typography Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-white/20 pt-6">
            <h4 className="text-2xl md:text-[40px] font-black tracking-[-0.05em] leading-none md:w-1/3">Typography</h4>
            <div className="flex flex-col md:w-2/3">
              <IndexItem number="(3.1)" title="TYPEFACE" href="#typeface" />
              <IndexItem number="(3.2)" title="TYPE SCALE" href="#typescale" />
              <IndexItem number="(3.3)" title="TYPE IN USE" href="#typeuse" />
            </div>
          </div>

          {/* Photography Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-white/20 pt-6">
            <h4 className="text-2xl md:text-[40px] font-black tracking-[-0.05em] leading-none md:w-1/3">Photography</h4>
            <div className="flex flex-col md:w-2/3">
              <IndexItem number="(4.1)" title="PRINCIPLES" href="#principles" />
              <IndexItem number="(4.2)" title="portraits" href="#portraits" />
              <IndexItem number="(4.3)" title="motion" href="#motion" />
              <IndexItem number="(4.4)" title="texture" href="#texture" />
            </div>
          </div>

          {/* Icons Section */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 border-t border-white/20 pt-6 border-b pb-12">
            <h4 className="text-2xl md:text-[40px] font-black tracking-[-0.05em] leading-none md:w-1/3">Icons</h4>
            <div className="flex flex-col md:w-2/3">
              <IndexItem number="(5.1)" title="library 1.5px" href="#icons-1" />
              <IndexItem number="(5.2)" title="library 2px" href="#icons-2" />
            </div>
          </div>

        </div>

        {/* Big Footer Text */}
        <div className="flex justify-center items-center w-full overflow-hidden mt-12">
          <h1 className="text-[20vw] md:text-[400px] font-black leading-[0.8] tracking-[-0.07em] text-[#f5f1e6] whitespace-nowrap">
            Kit®
          </h1>
        </div>

        {/* Footer Links */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mt-12">
          <p className="text-sm font-bold text-[#6e6d82]">
            Designed:<br/>
            <a href="#" className="text-white hover:text-white/70 transition-colors">Crafted Inc®</a>
          </p>
          <p className="text-sm font-bold text-[#6e6d82] md:absolute md:left-1/2 md:-translate-x-1/2">
            All Rights Reserved
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm font-bold text-white hover:text-white/70 transition-colors">Instagram</a>
            <a href="#" className="text-sm font-bold text-white hover:text-white/70 transition-colors">X</a>
            <a href="#" className="text-sm font-bold text-white hover:text-white/70 transition-colors">YouTube</a>
          </div>
        </div>

      </div>
    </section>
  );
};


function App() {
  return (
    <div className="min-h-screen bg-[#050505] pb-4 px-2 md:px-4 selection:bg-[#140acc] selection:text-white">
      <NavBar />
      <main className="flex flex-col gap-4 pt-4">
        <HeroSection />
        <IntroSection />
        <IndexSection />
      </main>
    </div>
  );
}

export default App;