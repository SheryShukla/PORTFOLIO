/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, Send, Terminal, Sparkles, Code } from "lucide-react";
import { PERSONAL_INFO } from "../data";
import profileImage from "../assets/images/profile.jpeg";

export default function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleDownloadResume = () => {
    // Generate a temporary printed state or direct printable resume trigger
    window.print();
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-deep-space"
    >
      {/* Background radial gradient mask for immersive feeling */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(249,115,22,0.06),rgba(9,9,11,0))]" />

      {/* Modern Neon Floating Blobs (Motion animated) */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glow-blob w-[300px] h-[300px] bg-electric-orange/10 top-10 left-10"
      />
      
      <motion.div
        animate={{
          x: [0, -30, 30, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glow-blob w-[400px] h-[400px] bg-electric-orange/5 bottom-20 right-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Columns */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Status Batch */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border border-violet-punch/35 w-fit mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-orange"></span>
              </span>
              <span className="font-mono text-xs text-electric-orange tracking-wide font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Available for Roles and Freelance Opportunities
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-crisp-ivory/60 font-mono text-sm tracking-[0.2em] uppercase mb-2"
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display font-bold text-5xl sm:text-6xl xl:text-7xl tracking-tight text-crisp-ivory mb-4"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            {/* Dynamic Role Gradient */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-electric-orange to-vibrant-gold mb-6"
            >
              {PERSONAL_INFO.role}
            </motion.h2>

            {/* Tagline description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-crisp-ivory/85 text-lg leading-relaxed max-w-xl mb-10"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Premium Recruiter Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap lg:space-x-4 gap-4"
              id="hero-cta-buttons"
            >
              <button
                onClick={(e) => scrollToSection(e, "#projects")}
                className="group relative flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-electric-orange hover:bg-primary-dark text-white font-semibold text-sm tracking-wide transition-all duration-300 shadow-[0_4px_20px_rgba(161,82,222,0.25)] hover:shadow-[0_6px_25px_rgba(161,82,222,0.45)] scale-100 hover:scale-[1.02] active:scale-95 focus:outline-none cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                onClick={handleDownloadResume}
                className="group flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold text-sm tracking-wide transition-all duration-300 scale-100 hover:scale-[1.02] active:scale-95 focus:outline-none cursor-pointer"
              >
                <Download className="w-4.5 h-4.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-electric-orange" />
                <span>Save CV / Resume</span>
              </button>

              <button
                onClick={(e) => scrollToSection(e, "#contact")}
                className="group flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-transparent hover:bg-purple-100/60 border border-transparent text-crisp-ivory/80 hover:text-crisp-ivory font-semibold text-sm tracking-wide transition-all duration-300 focus:outline-none cursor-pointer"
              >
                <Send className="w-4.5 h-4.5 group-hover:rotate-12 transition-transform duration-300 text-electric-orange" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Mini terminal accent */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="mt-12 hidden sm:flex items-center space-x-2 text-crisp-ivory/60 font-mono text-xs border-t border-purple-200/80 pt-6 w-fit"
            >
              <Terminal className="w-3.5 h-3.5 text-electric-orange" />
              <span>shery@node-engine:~$&nbsp;</span>
              <span className="text-crisp-ivory/80 font-medium">npx introduce-shery-shukla --role=fullstack</span>
            </motion.div>

          </div>

          {/* Profile Image Column */}
          <div className="col-span-1 lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative group cursor-pointer"
            >
              {/* Complex Glow Ring Behind */}
              <div className="absolute -inset-1.5 bg-linear-to-r from-electric-orange/30 via-purple-300 to-electric-orange/40 rounded-full opacity-60 blur-lg group-hover:opacity-85 transition-opacity duration-500 animate-[spin_20s_linear_infinite]" />
              
              {/* Circular border wrapper */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-84 md:h-84 rounded-full overflow-hidden border-4 border-deep-space bg-purple-100 shadow-2xl flex items-center justify-center">
                
                {/* Genuine Custom Generated Avatar from Image Generator */}
                <img
                  src={profileImage}
                  alt="Shery Shukla Profile Avatar"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Aesthetic HUD scan overlays */}
                <div className="absolute inset-0 bg-linear-to-t from-deep-space/20 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              {/* Float code tag */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute shadow-[0_8px_30px_rgba(161,82,222,0.12)] -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 glass-panel border border-white/80 rounded-xl p-3 flex items-center space-x-2 z-20"
              >
                <div className="w-7 h-7 rounded-lg bg-electric-orange/10 flex items-center justify-center text-electric-orange border border-electric-orange/20">
                  <Code className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-[10px] text-crisp-ivory/60 leading-none uppercase">Primary Stack</p>
                  <p className="font-display font-bold text-xs text-crisp-ivory leading-tight">React & Django</p>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
