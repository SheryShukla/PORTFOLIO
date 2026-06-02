/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Terminal, Layout, Database, Network, Globe } from "lucide-react";
import { SKILLS_DATA } from "../data";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", ...SKILLS_DATA.map((cat) => cat.title)];

  const getIcon = (title: string) => {
    switch (title) {
      case "Frontend Stack":
        return <Layout className="w-5 h-5 text-electric-orange" />;
      case "Backend Core":
        return <Network className="w-5 h-5 text-electric-orange" />;
      case "Database Engines":
        return <Database className="w-5 h-5 text-electric-orange" />;
      default:
        return <Globe className="w-5 h-5 text-electric-orange" />;
    }
  };

  const filteredCategories = activeTab === "All"
    ? SKILLS_DATA
    : SKILLS_DATA.filter((cat) => cat.title === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-deep-space">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center md:text-left mb-12">
          <div className="inline-flex items-center space-x-2 text-electric-orange font-mono text-sm uppercase tracking-widest mb-3">
            <Cpu className="w-4 h-4" />
            <span>02 . Core Stack</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crisp-ivory tracking-tight">
            Comprehensive Skill Compendium
          </h2>
          <p className="text-crisp-ivory/60 text-sm mt-3 max-w-xl">
            A production-vetted repertoire of modern technologies, databases, and continuous delivery platforms.
          </p>
        </div>

        {/* Tab Filter Slider */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-purple-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none cursor-pointer ${
                activeTab === cat
                  ? "bg-electric-orange text-white shadow-[0_4px_12px_rgba(161,82,222,0.25)]"
                  : "text-crisp-ivory/60 hover:text-crisp-ivory hover:bg-[#a152de]/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Animation Loop */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, catIdx) => (
              <motion.div
                key={category.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel border border-[#a152de]/15 rounded-2xl p-6 sm:p-8 shadow-xl hover:border-electric-orange/30 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category Title & Icon Wrapper */}
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-purple-200">
                    <div className="p-2.5 rounded-lg bg-purple-100/50 border border-purple-200 flex items-center justify-center">
                      {getIcon(category.title)}
                    </div>
                    <h3 className="font-display font-bold text-xl text-crisp-ivory tracking-wide">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills Grid within Category */}
                  <div className="grid grid-cols-2 gap-4">
                    {category.skills.map((skill, skillIdx) => (
                      <div
                        key={skillIdx}
                        className="group flex items-center space-x-3 p-3.5 rounded-xl bg-white/85 border border-purple-100 hover:border-electric-orange/20 hover:bg-white transition-all duration-200"
                      >
                        {/* Bullet detail block */}
                        <div className="w-1.5 h-1.5 rounded-full bg-electric-orange group-hover:scale-150 transition-transform duration-300 shadow-[0_0_10px_rgba(161,82,222,0.5)]" />
                        <span className="font-display font-medium text-sm text-crisp-ivory/90 group-hover:text-crisp-ivory transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
