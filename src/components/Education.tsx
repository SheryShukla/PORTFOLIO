/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { EDUCATION_DATA } from "../data";

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-deep-space">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-purple-300/30 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <GraduationCap className="w-4 h-4" />
            <span>05 . Academic Dossier</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Education Timeline
          </h2>
          <p className="text-crisp-ivory/60 text-sm mt-3 max-w-xl mx-auto">
            Strong foundation in Computer Science with expertise in software engineering, database design, and scalable application development.
          </p>
        </div>

        {/* Education Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl glass-panel bg-white/70 hover:bg-white border border-[#a152de]/15 hover:border-electric-orange/30 transition-all duration-300 shadow-xl"
            >
              <div>
                {/* Header indicators */}
                <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-purple-100">
                  <div className="p-3 rounded-xl bg-purple-100/50 border border-purple-200 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-electric-orange" />
                  </div>
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-xs text-crisp-ivory/70 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-electric-orange" />
                    <span>{edu.duration}</span>
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-xl text-crisp-ivory tracking-tight group-hover:text-electric-orange transition-colors">
                  {edu.degree}
                </h3>
                
                <h4 className="font-display font-semibold text-sm text-electric-orange tracking-wide mt-2">
                  {edu.institution}
                </h4>

                {edu.details && (
                  <p className="text-crisp-ivory/70 text-sm leading-relaxed mt-4">
                    {edu.details}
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
