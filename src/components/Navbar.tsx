/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of the navbar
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

  return (
    <nav
      id="navbar-root"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass-nav py-3 shadow-[0_8px_30px_rgba(161,82,222,0.06)]" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Brand */}
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, "#hero")}
            className="flex items-center space-x-2 group focus:outline-none"
            id="nav-brand"
          >
            <span className="font-display font-semibold text-xl tracking-wider text-crisp-ivory">
              SHERY<span className="text-electric-orange font-bold">.DEV</span>
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-electric-orange animate-pulse group-hover:scale-150 transition-transform"></div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium tracking-wide transition-all duration-200 focus:outline-none ${
                  activeSection === item.href.slice(1)
                    ? "text-electric-orange bg-[#a152de]/10 border border-electric-orange/20"
                    : "text-crisp-ivory/75 hover:text-crisp-ivory hover:bg-[#a152de]/5 border border-transparent"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Core Contacts Panel (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-crisp-ivory/80 hover:text-electric-orange p-2 rounded-full hover:bg-[#a152de]/10 transition-all focus:outline-none"
              title="GitHub"
            >
              <Github className="w-5 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-crisp-ivory/80 hover:text-electric-orange p-2 rounded-full hover:bg-[#a152de]/10 transition-all focus:outline-none"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-4" />
            </a>
            <a
              href={`#contact`}
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="flex items-center space-x-1 px-4 py-2 rounded-lg bg-electric-orange hover:bg-primary-dark text-white font-medium text-xs tracking-wider uppercase transition-all duration-200 shadow-[0_4px_14px_rgba(161,82,222,0.2)] focus:outline-none"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Hamburger button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-crisp-ivory hover:text-electric-orange hover:bg-purple-100 transition-all focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              id="mobile-menu-btn"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 bg-deep-space/95 backdrop-blur-xl border-b border-[#a152de]/15 mt-2 animate-fadeIn">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`block px-4 py-2.5 rounded-lg text-base font-semibold tracking-wide transition-all ${
                  activeSection === item.href.slice(1)
                    ? "text-electric-orange bg-white/95 border-l-4 border-electric-orange border-y border-r border-[#a152de]/10"
                    : "text-crisp-ivory/80 hover:text-crisp-ivory hover:bg-purple-100/55"
                }`}
              >
                {item.name}
              </a>
            ))}
            <div className="pt-4 pb-2 border-t border-[#a152de]/15 flex items-center justify-around">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-crisp-ivory/70 hover:text-electric-orange flex items-center space-x-2 text-sm focus:outline-none"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-crisp-ivory/70 hover:text-electric-orange flex items-center space-x-2 text-sm focus:outline-none"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-crisp-ivory/70 hover:text-electric-orange flex items-center space-x-2 text-sm focus:outline-none"
              >
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
