import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Users,
  GitBranch,
  Layers,
  Layout,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from '../components/ProjectVisuals';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[currentIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-navy dark:text-white">Case Study Not Found</h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  const cs = project.caseStudy;
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="bg-bg-main dark:bg-[#0B1422] pb-24">
      {/* Hero Header */}
      <header className="bg-bg-secondary dark:bg-[#0D1829] border-b border-line dark:border-slate-800 pt-10 pb-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary dark:text-slate-300 hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-navy text-white text-xs font-mono">
                PROJECT {project.id}
              </span>
              <span className="px-3 py-1 rounded-full bg-accent-light dark:bg-navy text-accent dark:text-blue-300 text-xs font-semibold">
                {project.category}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy dark:text-white leading-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary dark:text-slate-300 max-w-3xl">
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-xs font-medium text-navy dark:text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Large Preview */}
          <div className="rounded-2xl overflow-hidden border border-line dark:border-slate-700 shadow-card bg-white dark:bg-slate-900">
            <ProjectVisual slug={project.slug} />
          </div>
        </div>
      </header>

      {/* 13-Step Storytelling Structure */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-12">
        {/* 1. Project Overview */}
        <section className="space-y-3">
          <SectionLabel num="01" title="Project Overview" />
          <p className="text-ink-primary dark:text-slate-200 leading-relaxed text-base sm:text-lg">
            {cs.overview}
          </p>
        </section>

        {/* 2. Problem Statement & Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-bg-secondary dark:bg-slate-900 border border-line dark:border-slate-700 p-6 space-y-2.5">
            <SectionLabel num="02" title="Problem Statement" />
            <p className="text-sm sm:text-base text-ink-secondary dark:text-slate-300 leading-relaxed">
              {cs.problemStatement}
            </p>
          </div>
          <div className="rounded-2xl bg-accent-light/50 dark:bg-navy/50 border border-accent/20 p-6 space-y-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
              Design Solution
            </span>
            <h3 className="font-heading text-lg font-bold text-navy dark:text-white">
              Proposed Experience
            </h3>
            <p className="text-sm sm:text-base text-ink-primary dark:text-slate-200 leading-relaxed">
              {cs.solution}
            </p>
          </div>
        </section>

        {/* Key Features & Contributions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 sm:p-8 space-y-4">
            <h3 className="font-heading text-xl font-bold text-navy dark:text-white">
              Key Features
            </h3>
            <div className="space-y-3">
              {project.keyFeatures.map((feat) => (
                <div key={feat} className="flex items-start gap-2.5 text-sm text-ink-primary dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {project.contributions && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 sm:p-8 space-y-4">
              <h3 className="font-heading text-xl font-bold text-navy dark:text-white">
                My Contribution
              </h3>
              <div className="space-y-3">
                {project.contributions.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-ink-primary dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 3. Target Audience */}
        <section className="space-y-3">
          <SectionLabel num="03" title="Target Audience" />
          <p className="text-ink-secondary dark:text-slate-300 leading-relaxed">
            {cs.targetAudience}
          </p>
        </section>

        {/* 4. Research and Observations */}
        <section className="rounded-2xl border border-dashed border-accent/40 bg-bg-secondary dark:bg-slate-900/60 p-6 space-y-2">
          <SectionLabel num="04" title="Research & Observations" />
          <p className="text-sm sm:text-base text-ink-secondary dark:text-slate-300 leading-relaxed">
            {cs.researchAndObservations}
          </p>
        </section>

        {/* 5. User Personas */}
        <section className="space-y-4">
          <SectionLabel num="05" title="User Personas" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {cs.personas.map((persona) => (
              <div
                key={persona.name}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 space-y-3 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-light dark:bg-navy flex items-center justify-center text-accent">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-navy dark:text-white text-sm sm:text-base">
                      {persona.name}
                    </h4>
                    <p className="text-xs text-ink-secondary dark:text-slate-400">{persona.role}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-ink-primary dark:text-slate-200">
                  <strong className="text-navy dark:text-white">Goal:</strong> {persona.goal}
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300">
                  <strong className="text-navy dark:text-white">Pain Point:</strong> {persona.painPoint}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. User Journey */}
        <section className="space-y-4">
          <SectionLabel num="06" title="User Journey" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {cs.userJourney.map((step, i) => (
              <div
                key={step.stage}
                className="rounded-xl bg-bg-secondary dark:bg-slate-900 border border-line dark:border-slate-700 p-4 space-y-2"
              >
                <span className="text-[11px] font-mono text-accent font-semibold">
                  0{i + 1} · {step.stage}
                </span>
                <p className="text-xs text-ink-primary dark:text-slate-200 leading-relaxed">
                  {step.action}
                </p>
                <span className="inline-block px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-line dark:border-slate-700 text-[10px] font-medium text-ink-secondary dark:text-slate-300">
                  Feeling: {step.emotion}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Information Architecture & 8. User Flow */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent" />
              <SectionLabel num="07" title="Information Architecture" inline />
            </div>
            <ul className="space-y-2">
              {cs.informationArchitecture.map((node) => (
                <li
                  key={node}
                  className="px-3.5 py-2.5 rounded-xl bg-bg-secondary dark:bg-slate-800 border border-line dark:border-slate-700 text-xs sm:text-sm font-medium text-navy dark:text-slate-200"
                >
                  {node}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-accent" />
              <SectionLabel num="08" title="User Flow" inline />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {cs.userFlow.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="px-3 py-2 rounded-xl bg-accent-light dark:bg-navy text-navy dark:text-blue-200 text-xs font-semibold">
                    {step}
                  </span>
                  {i < cs.userFlow.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-ink-secondary" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Low-Fidelity Wireframes & 10. High-Fidelity Designs */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-dashed border-line dark:border-slate-700 bg-bg-secondary dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Layout className="w-4 h-4 text-accent" />
              <SectionLabel num="09" title="Low-Fidelity Wireframes" inline />
            </div>
            <div className="h-44 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 flex items-center justify-center p-4 text-center">
              <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300">
                {cs.wireframesNote}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-line dark:border-slate-700 bg-bg-secondary dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <SectionLabel num="10" title="High-Fidelity Designs" inline />
            </div>
            <div className="h-44 rounded-xl bg-white dark:bg-slate-800 border border-line dark:border-slate-700 flex items-center justify-center p-4 text-center">
              <p className="text-xs sm:text-sm text-ink-secondary dark:text-slate-300">
                {cs.highFidelityNote}
              </p>
            </div>
          </div>
        </section>

        {/* 11. Prototyping & 12. Testing and Improvements */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-line dark:border-slate-700 p-6 space-y-2.5">
            <SectionLabel num="11" title="Prototyping" />
            <p className="text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
              {cs.prototypingNote}
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-line dark:border-slate-700 bg-bg-secondary dark:bg-slate-900 p-6 space-y-2.5">
            <SectionLabel num="12" title="Testing & Improvements" />
            <p className="text-sm text-ink-secondary dark:text-slate-300 leading-relaxed">
              {cs.testingAndImprovements}
            </p>
          </div>
        </section>

        {/* 13. Key Learnings */}
        <section className="rounded-2xl bg-navy text-white p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="w-5 h-5 text-blue-300" />
            <h3 className="font-heading text-xl font-bold">13. Key Learnings</h3>
          </div>
          <ul className="space-y-2.5">
            {cs.keyLearnings.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-300 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Next Project CTA */}
        <div className="pt-6 border-t border-line dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-navy dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            All Projects
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            <span>Next: {nextProject.shortTitle}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function SectionLabel({ num, title, inline = false }) {
  if (inline) {
    return (
      <h3 className="font-heading text-lg font-bold text-navy dark:text-white">
        <span className="text-accent font-mono text-sm mr-1.5">{num}.</span>
        {title}
      </h3>
    );
  }
  return (
    <div>
      <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
        Step {num}
      </span>
      <h3 className="font-heading text-xl font-bold text-navy dark:text-white">{title}</h3>
    </div>
  );
}
