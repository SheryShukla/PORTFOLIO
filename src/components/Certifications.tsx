/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Award, ShieldCheck, Stars, ExternalLink } from "lucide-react";
import { CERTIFICATIONS_DATA } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-deep-space">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <Award className="w-4 h-4" />
            <span>06 . Accreditations</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Professional Credentials & Achievements
          </h2>
          <p className="text-crisp-ivory/60 text-sm mt-3 max-w-xl">
            Verified masteries, continuous bootcamp completions, and collaborative engineering hackathons.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl glass-panel bg-white/70 hover:bg-white border border-[#a152de]/15 hover:border-electric-orange/30 shadow-xl overflow-hidden transition-all duration-300 scale-100 hover:scale-[1.02]"
            >
              
              {/* Corner soft glow */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-[#a152de]/10 via-transparent to-transparent rounded-bl-full pointer-events-none" />

              <div>
                {/* Badge Indicator Row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-2.5 rounded-lg bg-electric-orange/10 border border-electric-orange/20 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-electric-orange" />
                  </div>
                  <Stars className="w-4 h-4 text-crisp-ivory/25 group-hover:text-electric-orange group-hover:rotate-12 transition-all duration-300" />
                </div>

                <h3 className="font-display font-extrabold text-lg text-crisp-ivory tracking-tight leading-snug group-hover:text-electric-orange transition-colors">
                  {cert.title}
                </h3>

                {cert.issuer && (
                  <p className="font-sans font-semibold text-xs text-crisp-ivory/60 tracking-wide mt-2">
                    Issued by: {cert.issuer}
                  </p>
                )}

                {cert.description && (
                  <p className="text-crisp-ivory/70 text-sm leading-relaxed mt-4">
                    {cert.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
