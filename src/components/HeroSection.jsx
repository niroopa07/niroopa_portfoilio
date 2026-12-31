import { motion } from 'framer-motion';
import { ArrowRight, Download, Compass, Cpu, Code2, Layers, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadVerifiedResume } from '../utils/resumeGenerator';

const EXPERTISE_ICONS = [Layers, Cpu, Code2];

export default function HeroSection({ onExploreWork }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-bg-main dark:bg-[#0B1422] pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-line/70 dark:border-slate-800/80"
    >
      {/* Architectural Tech Background */}
      <div className="absolute inset-0 bg-tech-grid opacity-70 pointer-events-none" />
      <div className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-accent-light/70 dark:bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-[320px] h-[320px] rounded-full bg-slate-100 dark:bg-navy/30 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            {/* Availability & Identity Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-bg-secondary dark:bg-navy/70 border border-line dark:border-slate-700 text-xs sm:text-sm font-medium text-navy dark:text-slate-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>{PERSONAL_INFO.availabilityNote}</span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg font-semibold text-accent dark:text-blue-400 tracking-wide"
            >
              {PERSONAL_INFO.heroGreeting}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-navy dark:text-white leading-[1.12] tracking-tight"
            >
              {PERSONAL_INFO.heroHeading}
            </motion.h1>

            {/* Intro */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-ink-secondary dark:text-slate-300 max-w-2xl leading-relaxed"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Three Expertise Labels */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5 pt-1">
              {PERSONAL_INFO.expertiseLabels.map((label, idx) => {
                const Icon = EXPERTISE_ICONS[idx] || Compass;
                return (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-bg-secondary dark:bg-slate-800/70 border border-line dark:border-slate-700 text-xs sm:text-sm font-medium text-navy dark:text-slate-200 shadow-sm"
                  >
                    <Icon className="w-4 h-4 text-accent" />
                    <span>{label}</span>
                  </span>
                );
              })}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-navy text-white font-medium text-sm sm:text-base hover:bg-accent transition-all shadow-card hover:shadow-elevated"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={downloadVerifiedResume}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 text-navy dark:text-white font-medium text-sm sm:text-base hover:border-accent hover:text-accent transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Visual: Profile Portrait Frame + Abstract Tech Geometry */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[400px]">
              {/* Subtle Floating Geometric Elements */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-5 -left-6 z-20 items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 shadow-card"
              >
                <div className="w-8 h-8 rounded-lg bg-accent-light dark:bg-navy flex items-center justify-center text-accent">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-ink-secondary dark:text-slate-400">
                    Focus
                  </p>
                  <p className="text-xs font-semibold text-navy dark:text-white">
                    Human-Centered UI/UX
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -bottom-4 -right-4 z-20 items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 shadow-card"
              >
                <div className="w-8 h-8 rounded-lg bg-navy text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-ink-secondary dark:text-slate-400">
                    Degree
                  </p>
                  <p className="text-xs font-semibold text-navy dark:text-white">
                    AI &amp; ML · Class of 2029
                  </p>
                </div>
              </motion.div>

              {/* Main Portrait + Abstract Tech Frame */}
              <div className="relative rounded-3xl bg-bg-secondary dark:bg-slate-900 border border-line dark:border-slate-700 p-5 shadow-elevated overflow-hidden">
                {/* Abstract Geometric SVG Backdrop */}
                <svg
                  viewBox="0 0 360 400"
                  className="w-full h-auto rounded-2xl bg-gradient-to-br from-[#F8FAFC] via-[#E8F1FC]/60 to-[#FFFFFF] dark:from-[#0F1D32] dark:via-[#142B49] dark:to-[#0B1422] border border-line/80 dark:border-slate-700"
                  role="img"
                  aria-label="Niroopa K Profile Photograph Placeholder and Technology Visual"
                >
                  <defs>
                    <pattern id="heroGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#2878D0"
                        strokeOpacity="0.1"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="360" height="400" fill="url(#heroGrid)" />

                  {/* Orbiting tech rings */}
                  <circle cx="180" cy="175" r="118" fill="none" stroke="#2878D0" strokeOpacity="0.18" strokeDasharray="5 6" />
                  <circle cx="180" cy="175" r="88" fill="#E8F1FC" fillOpacity="0.65" />

                  {/* Clean Minimal Portrait Silhouette */}
                  <circle cx="180" cy="146" r="42" fill="#142B49" fillOpacity="0.9" />
                  <path
                    d="M112 256 C112 214, 142 198, 180 198 C218 198, 248 214, 248 256"
                    fill="#142B49"
                    fillOpacity="0.9"
                  />

                  {/* Accent Nodes */}
                  <circle cx="80" cy="100" r="5" fill="#2878D0" />
                  <circle cx="288" cy="128" r="4" fill="#142B49" />
                  <circle cx="272" cy="260" r="6" fill="#2878D0" fillOpacity="0.6" />

                  {/* Editable Photo Label */}
                  <rect x="64" y="302" width="232" height="62" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
                  <text
                    x="180"
                    y="328"
                    textAnchor="middle"
                    fill="#142B49"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    NIROOPA K
                  </text>
                  <text
                    x="180"
                    y="348"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    [Profile Photo Area — Replace with Portrait]
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
