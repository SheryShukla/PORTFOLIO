/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Folder, Github, ExternalLink, Code2, Sparkles } from "lucide-react";
import { PROJECTS_DATA } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-deep-space">
      {/* Visual lighting dividing border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <Folder className="w-4 h-4" />
            <span>04 . Work Portfolio</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Featured Prototypes & Platforms
          </h2>
          <p className="text-crisp-ivory/60 text-sm mt-3 max-w-xl">
            A selective highlight of engineering systems showcasing robust databases, clean security protocols, and client integrations.
          </p>
        </div>

        {/* Project Card Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col h-full rounded-2xl glass-panel hover:bg-white border border-[#a152de]/15 hover:border-electric-orange/30 overflow-hidden shadow-2xl transition-all duration-300 scale-100 hover:scale-[1.02]"
            >
              
              {/* Project Image Placeholder & Visual Panel */}
              <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-purple-200/50 to-purple-300/30 flex items-center justify-center border-b border-purple-100">
                {/* Simulated Glass-Gradient Mesh Graphic */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#a152de]/15 via-purple-100 to-electric-orange/10 transition-opacity group-hover:opacity-85" />
                
                {/* Decorative Tech Rings */}
                <div className="absolute w-36 h-36 rounded-full border border-purple-200/50 animate-[spin_20s_linear_infinite]" />
                <div className="absolute w-24 h-24 rounded-full border border-dashed border-electric-orange/15 animate-[spin_10s_linear_infinite]" />
                
                {/* Glowing Core Badge Icon */}
                <div className="relative z-10 p-4 rounded-2xl bg-white/80 border border-purple-200 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Code2 className="w-8 h-8 text-electric-orange" />
                </div>

                <div className="absolute top-2 right-3 font-mono text-[9px] text-electric-orange flex items-center gap-1 font-semibold">
                  <Sparkles className="w-2.5 h-2.5 animate-pulse" /> Active Deploy
                </div>
              </div>

              {/* Card Body Content */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  {/* Title & Achievements */}
                  <h3 className="font-display font-extrabold text-xl text-crisp-ivory tracking-tight group-hover:text-electric-orange transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-crisp-ivory/70 text-sm leading-relaxed mt-3.5 mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Dynamic Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((badge) => (
                      <span
                        key={badge}
                        className="px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase font-mono rounded bg-purple-100/60 border border-purple-200 text-purple-800"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Recruiter Call To Actions */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-purple-100">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold text-xs tracking-wide transition-all focus:outline-none cursor-pointer"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {/* {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-electric-orange hover:bg-primary-dark text-white font-semibold text-xs tracking-wide transition-all focus:outline-none shadow-[0_2px_10px_rgba(161,82,222,0.15)] cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )} */}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
