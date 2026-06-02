/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageSeed: string; // for high-quality picsum rendering
}

export interface Skill {
  name: string;
  level?: string; // e.g. "Advanced", "Intermediate"
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  details?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer?: string;
  description?: string;
}
