import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisuals';
import CapCutShowcase from './CapCutShowcase';

const FILTER_TABS = ['All', 'UI/UX Design', 'Creative Media'];

function TiltProjectCard({ project, index, isFeaturedSpan }) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 4.5,
      rotateY: px * 4.5,
      x: px * 6,
      y: py * 6,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, x: 0, y: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        x: tilt.x * 0.35,
        y: tilt.y * 0.35,
      }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className={`group rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 overflow-hidden shadow-soft hover:shadow-elevated hover:border-accent/45 transition-shadow duration-300 flex flex-col ${
        isFeaturedSpan ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Responsive Visual Showcase */}
      <div className="relative overflow-hidden border-b border-line dark:border-slate-800">
        <div className="group-hover:scale-[1.03] transition-transform duration-500 ease-out">
          <ProjectVisual slug={project.slug} compact={!project.isFeatured} />
        </div>
        <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-line dark:border-slate-700 text-[11px] font-mono font-semibold text-navy dark:text-white shadow-sm">
            PROJECT {project.id}
          </span>
          {project.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-semibold shadow-sm">
              <Sparkles className="w-3 h-3 text-blue-300" />
              Featured UI/UX
            </span>
          )}
        </div>
        {project.statusLabel && (
          <span className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-line dark:border-slate-700 text-[10px] font-mono text-ink-secondary dark:text-slate-300">
            {project.statusLabel}
          </span>
        )}
      </div>

      {/* Editorial Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy dark:text-white group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Featured Habify Highlights: Key Features & Contribution */}
          {project.isFeatured && project.contributions && (
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-line/70 dark:border-slate-800">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-navy dark:text-blue-300 font-semibold">
                  Key Features
                </p>
                <ul className="space-y-1">
                  {project.keyFeatures.slice(0, 4).map((feat) => (
                    <li key={feat} className="flex items-start gap-1.5 text-xs text-ink-secondary dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-navy dark:text-blue-300 font-semibold">
                  My Contribution
                </p>
                <ul className="space-y-1">
                  {project.contributions.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-xs text-ink-secondary dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 rounded-md bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-[11px] font-medium text-ink-secondary dark:text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy dark:text-blue-300 hover:text-accent transition-colors"
          >
            <span>View Project Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-bg-main dark:bg-[#0B1422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header & Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              Featured Work
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-white">
              Selected Projects &amp; Creative Media
            </h2>
            <p className="mt-3 text-ink-secondary dark:text-slate-300 text-sm sm:text-base">
              UI/UX design concepts, interactive prototypes, and CapCut video editing explorations.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeFilter === tab
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-bg-secondary dark:bg-slate-800 text-ink-secondary dark:text-slate-300 border border-line dark:border-slate-700 hover:border-accent/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, index) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={index}
              isFeaturedSpan={project.isFeatured && activeFilter === 'All'}
            />
          ))}
        </div>

        {/* CapCut Video Editing Showcase */}
        <CapCutShowcase />
      </div>
    </section>
  );
}
