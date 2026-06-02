/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const sections = [
      "hero",
      "about",
      "skills",
      "experience",
      "projects",
      "education",
      "certifications",
      "contact",
    ];

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    // Initial verification trigger
    handleScrollSpy();

    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  return (
    <>
    <div id="portfolio-applet-root" className="bg-deep-space text-crisp-ivory selection:bg-electric-orange/25 selection:text-crisp-ivory min-h-screen relative flex flex-col justify-between">
      
      {/* Absolute Ambient Light Overlays (Sleek Matte Dark Highlights) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-electric-orange/[0.04] via-transparent to-transparent z-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-electric-orange/[0.02] via-transparent to-transparent z-0" />

      {/* Transparent Glassmorphism Header Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Container Modules */}
      <main className="flex-grow">
        
        {/* HERO HERO SECTION */}
        <div id="hero">
          <Hero />
        </div>

        {/* ABOUT SECTION */}
        <div id="about">
          <About />
        </div>

        {/* SKILLS SECTION */}
        <div id="skills">
          <Skills />
        </div>

        {/* EXPERIENCE SECTION */}
        <div id="experience">
          <Experience />
        </div>

        {/* PROJECTS SECTION */}
        <div id="projects">
          <Projects />
        </div>

        {/* EDUCATION SECTION */}
        <div id="education">
          <Education />
        </div>

        {/* CERTIFICATIONS SECTION */}
        <div id="certifications">
          <Certifications />
        </div>

        {/* CONTACT DISPATCH UNIT */}
        <div id="contact">
          <Contact />
        </div>

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  </>
  );
}
