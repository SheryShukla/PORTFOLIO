/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { User, ShieldCheck, Cpu, Code2, Cloud, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function About() {
  const stats = [
    { label: "Engineering Internships", value: "4 Total", icon: Code2, color: "text-electric-orange bg-[#a152de]/10 border border-[#a152de]/20" },
    { label: "Deployments Accomplished", value: "AWS, Vercel", icon: Cloud, color: "text-vibrant-gold bg-vibrant-gold/10 border border-vibrant-gold/20" },
    { label: "Architecture Paradigms", value: "Scalable MVT", icon: Cpu, color: "text-purple-600 bg-[#a152de]/10 border border-[#a152de]/20" },
  ];

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-deep-space"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#a152de]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <User className="w-4 h-4" />
            <span>01 . About Me</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Building Fast, Scalable, and User-Centric Applications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Detailed Narrative Section */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel border-l-4 border-l-electric-orange rounded-xl p-8 shadow-xl bg-white/70 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles className="w-24 h-24 text-electric-orange" />
              </div>

              <p className="text-crisp-ivory/95 text-lg leading-relaxed relative z-10 font-normal">
                {PERSONAL_INFO.about}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-crisp-ivory/70 space-y-4 text-base leading-relaxed pl-4 border-l border-purple-200"
            >
              <p>
                From building backend systems with Python and Django to creating
                responsive frontend applications and deploying projects on AWS,
                I enjoy developing scalable solutions that deliver real value.
              </p>
              <p>
                During my internships, I collaborated with designers, product
                managers, and developers to build user-friendly web applications
                and deliver reliable solutions.
              </p>
            </motion.div>
          </div>

          {/* Quick Stats Sidebar Columns */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative flex items-center space-x-5 p-6 rounded-xl glass-panel hover:bg-white/95 border border-[#a152de]/12 hover:border-electric-orange/30 transition-all duration-300 shadow-md scale-100 hover:scale-[1.01]"
                >
                  <div
                    className={`p-4 rounded-xl flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-crisp-ivory tracking-wide">
                      {stat.value}
                    </h3>
                    <p className="text-crisp-ivory/60 text-xs tracking-wider uppercase font-mono mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
