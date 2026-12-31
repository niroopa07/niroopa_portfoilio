import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Figma,
  LayoutGrid,
  Layers,
  Search,
  Users,
  GitBranch,
  Component,
  Type,
  Palette,
  AlignJustify,
  MonitorSmartphone,
  Code2,
  Paintbrush,
  Braces,
  Atom,
  Terminal,
  BrainCircuit,
  Network,
  Sparkles,
  Cpu,
  PenTool,
  Film,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Figma,
  LayoutGrid,
  Layers,
  Search,
  Users,
  GitBranch,
  Component,
  Type,
  Palette,
  AlignJustify,
  MonitorSmartphone,
  Code2,
  Paintbrush,
  Braces,
  Atom,
  Terminal,
  BrainCircuit,
  Network,
  Sparkles,
  Cpu,
  PenTool,
  Film,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 bg-bg-main dark:bg-[#0B1422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              Capabilities
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-white">
              Skills &amp; Expertise
            </h2>
            <p className="mt-3 text-ink-secondary dark:text-slate-300 text-sm sm:text-base">
              A structured toolkit spanning user experience design, frontend engineering, AI/ML fundamentals, and creative media.
            </p>
          </motion.div>

          {/* Interactive Category Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-navy text-white shadow-sm'
                  : 'bg-bg-secondary dark:bg-slate-800 text-ink-secondary dark:text-slate-300 border border-line dark:border-slate-700 hover:border-accent/50'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-bg-secondary dark:bg-slate-800 text-ink-secondary dark:text-slate-300 border border-line dark:border-slate-700 hover:border-accent/50'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Category Blocks */}
        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-bg-secondary dark:bg-slate-900/70 border border-line dark:border-slate-800 p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-line dark:border-slate-800">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-navy dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-400 mt-0.5">
                    {category.subtitle}
                  </p>
                </div>
                <span className="text-xs font-mono text-accent bg-accent-light dark:bg-navy px-3 py-1 rounded-full self-start sm:self-auto">
                  {category.skills.length} Skills
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {category.skills.map((skill) => {
                  const Icon = ICON_MAP[skill.icon] || Sparkles;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="group flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 hover:border-accent/60 hover:shadow-soft transition-all"
                    >
                      <div className="w-9 h-9 rounded-lg bg-accent-light dark:bg-navy flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-ink-primary dark:text-slate-200 leading-snug">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
