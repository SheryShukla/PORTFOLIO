/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Terminal } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-deep-space py-12 border-t border-purple-200 relative overflow-hidden">
      {/* Background shadow structure */}
      <div className="absolute inset-0 bg-electric-orange/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Copyright */}
        <div className="text-center md:text-left">
          <p className="font-display font-bold text-base text-crisp-ivory tracking-wider">
            SHERY<span className="text-electric-orange">.DEV</span>
          </p>
          <p className="text-xs text-crisp-ivory/60 mt-1 leading-relaxed">
            &copy; {currentYear} {PERSONAL_INFO.name}.
          </p>
        </div>

        {/* Technical telemetry string satisfying our professional mandate (honest label, no simulated telemetry lines)
        <div className="hidden sm:flex items-center space-x-2 text-crisp-ivory/70 font-mono text-[10px] uppercase tracking-wider bg-purple-100/60 border border-purple-200/50 px-3.5 py-1.5 rounded-full font-semibold">
          <Terminal className="w-3.5 h-3.5 text-electric-orange" />
          <span>React 19 & Tailwind CSS 4</span>
        </div> */}

        {/* Scroll To Top widget link */}
        <div>
          <button
            onClick={handleScrollToTop}
            className="text-xs font-semibold tracking-wider text-crisp-ivory/70 hover:text-electric-orange cursor-pointer transition-all focus:outline-none"
          >
            Scroll Back to Top &uarr;
          </button>
        </div>

      </div>
    </footer>
  );
}
