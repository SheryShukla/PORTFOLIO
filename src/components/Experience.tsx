/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle2, Terminal } from "lucide-react";
import { EXPERIENCE_DATA } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-deep-space">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/30 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <Briefcase className="w-4 h-4" />
            <span>03 . Internship Experience</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Professional Track Record
          </h2>
          <p className="text-crisp-ivory/60 text-sm mt-3 max-w-xl mx-auto">
            Practical experience in web development, cloud deployment, and designing intuitive digital products through internships and projects.
          </p>
        </div>

        {/* Timeline Line Grid */}
        <div className="relative border-l-2 border-purple-200 ml-4 md:ml-32 space-y-12">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-8 sm:pl-12 group"
            >
              {/* Timeline Bullet Anchor Widget */}
              <div className="absolute left-[-11px] top-1.5 w-[20px] h-[20px] rounded-full bg-deep-space border-2 border-electric-orange flex items-center justify-center transition-all duration-300 group-hover:scale-130 group-hover:bg-electric-orange">
                <div className="w-1.5 h-1.5 rounded-full bg-electric-orange group-hover:bg-white" />
              </div>

              {/* Company & Period sidebar anchor (rendered absolute left on desktop) */}
              <div className="md:absolute md:left-[-140px] md:top-1.5 md:w-32 text-left mb-2 md:mb-0">
                <span className="font-mono text-xs font-semibold tracking-wider text-electric-orange block">
                  {exp.duration.split("–")[1]?.trim() || exp.duration}
                </span>
                <span className="font-mono text-[10px] text-crisp-ivory/60 block tracking-wide uppercase mt-0.5">
                  {exp.duration.split("–")[0]?.trim()}
                </span>
              </div>

              {/* Timeline Card */}
              <div className="glass-panel border border-[#a152de]/15 rounded-2xl p-6 md:p-8 hover:border-electric-orange/30 transition-all duration-300 shadow-xl bg-white/70 hover:bg-white relative overflow-hidden">
                
                {/* Visual Glow Layer inside Card */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#a152de]/5 to-transparent rounded-bl-full pointer-events-none" />

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                  <div>
                    <h3 className="font-display font-extrabold text-xl md:text-2xl text-crisp-ivory tracking-tight group-hover:text-electric-orange transition-colors">
                      {exp.role}
                    </h3>
                    <p className="font-display font-semibold text-sm text-electric-orange tracking-wide mt-1">
                      {exp.company}
                    </p>
                  </div>
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-100/60 border border-purple-200/50 text-crisp-ivory/80 text-xs w-fit">
                    <Calendar className="w-3.5 h-3.5 text-electric-orange" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-4 text-crisp-ivory/80 text-sm md:text-base leading-relaxed">
                  {exp.achievements.map((achievement, actIdx) => (
                    <li key={actIdx} className="flex items-start space-x-3 group/item">
                      <CheckCircle2 className="w-5 h-5 text-electric-orange/80 shrink-0 mt-0.5 group-hover/item:text-electric-orange transition-colors" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
