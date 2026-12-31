import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Figma,
  LayoutGrid,
  Layers,
  Search,
  GitBranch,
  Palette,
  Code2,
  Paintbrush,
  Braces,
  Terminal,
  Database,
  Sparkles,
  PenTool,
  Film,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Figma,
  LayoutGrid,
  Layers,
  Search,
  GitBranch,
  Palette,
  Code2,
  Paintbrush,
  Braces,
  Terminal,
  Database,
  Sparkles,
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
              Combining user-centered interface design, technical learning, and creative video storytelling.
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
        <div className="space-y-8">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill, idx) => {
                  const Icon = ICON_MAP[skill.icon] || Sparkles;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      whileHover={{ y: -3 }}
                      className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 hover:border-accent/60 hover:shadow-soft transition-all space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-accent-light dark:bg-navy flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-ink-primary dark:text-slate-100 leading-snug">
                              {skill.name}
                            </p>
                            <p className="text-[11px] text-ink-secondary dark:text-slate-400">
                              {skill.tag}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Subtle visual accent bar without fake percentages */}
                      <div className="h-1 w-full rounded-full bg-bg-secondary dark:bg-slate-800 overflow-hidden">
                        <div className="h-full w-1/3 group-hover:w-full bg-gradient-to-r from-accent to-navy dark:to-blue-400 rounded-full transition-all duration-500 ease-out" />
                      </div>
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
