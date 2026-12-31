import { motion } from 'framer-motion';
import { GraduationCap, Compass, Cpu, Target, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-bg-secondary dark:bg-[#0D1829]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            About Me
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy dark:text-white">
            A Little About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Portrait & Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 shadow-soft">
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-[#E8F1FC] to-[#F8FAFC] dark:from-[#142B49] dark:to-[#0B1422] border border-line dark:border-slate-700 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-navy text-white flex items-center justify-center font-heading font-bold text-xl mb-3 shadow-card">
                  NK
                </div>
                <p className="font-heading font-bold text-navy dark:text-white text-base">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-ink-secondary dark:text-slate-400 mt-1">
                  {PERSONAL_INFO.education.department} · BIT
                </p>
                <span className="mt-3 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-[11px] font-mono text-ink-secondary dark:text-slate-300">
                  [About Photo Placeholder]
                </span>
              </div>

              <blockquote className="mt-6 text-sm sm:text-base text-ink-primary dark:text-slate-200 leading-relaxed border-l-2 border-accent pl-4">
                “{PERSONAL_INFO.aboutQuote}”
              </blockquote>
            </div>
          </motion.div>

          {/* Right Column: Narrative + Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 sm:p-8 shadow-soft space-y-4">
              <h3 className="font-heading text-xl font-bold text-navy dark:text-white">
                Where Human-Centered Design Meets Emerging Technology
              </h3>
              <p className="text-ink-secondary dark:text-slate-300 leading-relaxed">
                {PERSONAL_INFO.summary}
              </p>
              <p className="text-ink-secondary dark:text-slate-300 leading-relaxed">
                Currently pursuing my degree in{' '}
                <span className="font-semibold text-navy dark:text-white">
                  {PERSONAL_INFO.education.department}
                </span>{' '}
                at{' '}
                <span className="font-semibold text-navy dark:text-white">
                  {PERSONAL_INFO.education.institution}
                </span>{' '}
                (Class of {PERSONAL_INFO.education.graduationYear}), I actively bridge creative
                interface design with foundational AI/ML concepts and frontend web development.
              </p>
            </div>

            {/* 4 Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-5 hover:border-accent/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent-light dark:bg-navy flex items-center justify-center text-accent mb-3">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-navy dark:text-white text-sm mb-1">
                  Academic Foundation
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                  {PERSONAL_INFO.education.institution} — {PERSONAL_INFO.education.department} (Expected{' '}
                  {PERSONAL_INFO.education.graduationYear}).
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-5 hover:border-accent/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent-light dark:bg-navy flex items-center justify-center text-accent mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-navy dark:text-white text-sm mb-1">
                  UI/UX Design Curiosity
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                  Exploring user research, wireframing, prototyping, and design systems to craft intuitive interfaces.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-5 hover:border-accent/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent-light dark:bg-navy flex items-center justify-center text-accent mb-3">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-navy dark:text-white text-sm mb-1">
                  AI &amp; Emerging Tech
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                  Building strong fundamentals in Python, AI/ML, and Generative AI to understand intelligent product possibilities.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-5 hover:border-accent/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent-light dark:bg-navy flex items-center justify-center text-accent mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-navy dark:text-white text-sm mb-1">
                  Career Aspirations
                </h4>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
                  Short-term: {PERSONAL_INFO.careerObjective.shortTerm} Long-term:{' '}
                  {PERSONAL_INFO.careerObjective.longTerm}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
