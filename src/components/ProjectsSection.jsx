import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisuals';

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-bg-main dark:bg-[#0B1422]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            Featured Work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-white">
            Selected UI/UX Projects &amp; Case Studies
          </h2>
          <p className="mt-3 text-ink-secondary dark:text-slate-300 text-sm sm:text-base">
            Explorations in mobile applications, web platforms, campus wayfinding, and multi-modal kiosk interfaces.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`group rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 overflow-hidden shadow-soft hover:shadow-elevated hover:border-accent/40 transition-all duration-300 flex flex-col ${
                index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden border-b border-line dark:border-slate-800">
                <div className="group-hover:scale-[1.03] transition-transform duration-500 ease-out">
                  <ProjectVisual slug={project.slug} compact={index !== 0} />
                </div>
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-slate-900/95 border border-line dark:border-slate-700 text-[11px] font-mono font-semibold text-navy dark:text-white shadow-sm">
                  PROJECT {project.id}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{project.category}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy dark:text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Tools */}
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
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
